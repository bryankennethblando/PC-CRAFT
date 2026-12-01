import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { builds, partIds, placements } from '../../client/frontend/src/simulation/catalog.ts';
import { cables, requiredCableProgress, restoreCable } from '../../client/frontend/src/simulation/cableConfig.ts';
import { guidedScenarios, restoreGuide, verifyEpsPost } from '../../client/frontend/src/simulation/troubleshooting.ts';
import { one, transaction } from '../config/db.js';
import { conflict, endpoint, invalid, object } from '../http.js';
import { compatibility } from '../controllers/simulation.controller.js';

const cableState = z.record(z.string().max(32), object({
  from: z.boolean(), to: z.enum(['open', 'seated', 'reset', 'wrong-eps']),
}));
const buildState = { count: z.int().min(0).max(partIds.length), wiring: cableState };
const guideState = object({
  stage: z.enum(['observe', 'test', 'diagnose', 'fix', 'verify', 'complete']),
  evidence: z.array(z.int().min(0).max(2)).max(3),
  displayPort: z.enum(['motherboard', 'gpu', 'unplugged']).optional(),
  coolerStep: z.int().min(0).max(5).optional(),
});
const workshop = {
  assembly: {
    keys: ['basic-assembly', 'advanced-assembly', 'basic-disassembly', 'advanced-disassembly'],
    table: 'assembly_attempts',
    id: 'assembly_attempt_id',
    state: object(buildState),
  },
  troubleshooting: {
    keys: [...Object.keys(guidedScenarios), 'TS-004-basic', 'TS-004-advanced'],
    table: 'troubleshooting_attempts',
    id: 'attempt_id',
    state: z.union([object({ guide: guideState }), object({ wiring: cableState, verified: z.boolean() })]),
  },
};

function assess(kind, key, state) {
  if (kind === 'troubleshooting' && !key.startsWith('TS-004-')) {
    if (!state.guide) invalid('Send the guide progress for this scenario.');
    const guide = restoreGuide(guidedScenarios[key], state.guide);
    if (guide.stage !== state.guide.stage || guide.evidence.length !== state.guide.evidence.length) {
      invalid('The guide progress is inconsistent.');
    }
    return { complete: guide.stage === 'complete' };
  }
  const [buildId, mode] = kind === 'assembly' ? key.split('-') : [key.slice(7), 'disassembly'];
  if (!state.wiring) invalid('Send the wiring for this workspace.');
  if (Object.entries(state.wiring).some(([id, setting]) => {
    const cable = cables[buildId].find(cable => cable.id === id);
    return !cable || !restoreCable(cable, setting, mode);
  })) invalid('The workspace contains an invalid cable setting.');
  if (kind === 'troubleshooting') {
    if (state.verified && !verifyEpsPost(state.wiring).passed) invalid('Connect the required power cables before verifying POST.');
    return { complete: state.verified };
  }

  const build = builds[buildId];
  if (state.count > build.order.length) invalid('The workspace step is out of range.');
  const placed = placements(build, mode, state.count);
  const { connected, total } = requiredCableProgress(buildId, placed, state.wiring);
  const complete = state.count === build.order.length && (mode === 'disassembly' || connected === total);
  const installed = [
    ['case', 'case-matx', placed.case && !(mode === 'disassembly' && complete)],
    ['motherboard', 'board-am4', placed.motherboard],
    ['cpu', 'cpu-am4', placed.cpu],
    ['memory', 'ram-ddr4', placed.ram_1 || placed.ram_2],
  ];
  const snapshot = { version: 1, parts: installed.flatMap(([slot, part_id, present]) => present ? [{ slot, part_id }] : []) };
  return { complete, mode, snapshot };
}

export function mountLabWorkspace(router, kind) {
  const { keys, table, id, state } = workshop[kind];
  const path = '/attempts/workspace/:key';
  const params = object({ key: z.enum(keys) });
  const latest = (db, user, key) => one(db, `
    SELECT ${id} AS id, status, workspace_state AS state, workspace_revision AS revision
    FROM ${table} WHERE user_id = ? AND workspace_key = ? ORDER BY ${id} DESC LIMIT 1`, [user, key]);
  router.get(path, endpoint({ params }, async (req, { params }) => ({
    data: await latest(req.db, req.user.user_id, params.key) ?? null,
  })));
  router.put(path, endpoint({
    params,
    body: object({ state, revision: z.int().min(0).max(4294967294), restart: z.boolean().default(false) }),
  }, async (req, { params: { key }, body }) => ({
    data: await transaction(req.db, async db => {
      const { state, revision, restart } = body;
      const { complete, mode, snapshot } = assess(kind, key, state);
      const user = req.user.user_id;
      // Serialize writes for the learner, including the first save when no attempt row exists.
      await one(db, 'SELECT user_id FROM users WHERE user_id = ? FOR UPDATE', [user]);
      const current = await latest(db, user, key);
      if (revision !== (current?.revision ?? 0)) {
        if (current?.revision === revision + 1 && isDeepStrictEqual(current.state, state)) return current;
        conflict('This lab has a newer save. Reload the saved attempt to continue.');
      }
      if (current?.status === 'completed' && !restart) conflict('Attempt is closed. Restart to begin a new attempt.');
      if (restart && current?.status === 'in_progress') {
        await db.execute(`UPDATE ${table} SET status = 'abandoned' WHERE ${id} = ?`, [current.id]);
      }
      const status = complete ? 'completed' : 'in_progress';
      const values = [JSON.stringify(state), revision + 1, status, status];
      const fields = 'workspace_state = ?, workspace_revision = ?, status = ?, completed_at = IF(? = \'completed\', CURRENT_TIMESTAMP, NULL)';
      const result = snapshot && compatibility(snapshot);
      const assemblyFields = snapshot ? ', build_state_json = ?, compatibility_status = ?, compatibility_report_json = ?' : '';
      if (snapshot) values.push(JSON.stringify(snapshot), result.status, JSON.stringify(result.report));
      if (current?.status === 'in_progress' && !restart) {
        await db.execute(`UPDATE ${table} SET ${fields}${assemblyFields} WHERE ${id} = ?`, [...values, current.id]);
      } else {
        await db.execute(`INSERT INTO ${table} SET ${fields}${assemblyFields}, user_id = ?, workspace_key = ?${snapshot ? ', mode = ?' : ''}`,
          [...values, user, key, ...(snapshot ? [mode] : [])]);
      }
      return latest(db, user, key);
    }),
  })));
}
