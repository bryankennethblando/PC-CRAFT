import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer, request } from 'node:http';
import test from 'node:test';
import { createApp } from '../server.js';

test('authentication limits are shared across auth routes but isolated per client', { timeout: 5000 }, async t => {
  const config = await readFile(new URL('../../client/frontend/nginx.conf', import.meta.url), 'utf8');
  assert.match(config, /proxy_set_header X-Forwarded-For \$remote_addr;/);

  async function listen(server) {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise(resolve => server.close(resolve)));
    return server.address().port;
  }

  const proxyIp = '127.0.0.2';
  const api = await listen(createServer(createApp({}, 'http://localhost:3000', proxyIp)));
  const proxy = await listen(createServer((req, res) => {
    const upstream = request({
      host: '127.0.0.1', port: api, localAddress: proxyIp, method: req.method, path: req.url,
      headers: { ...req.headers, 'x-forwarded-for': req.socket.remoteAddress },
    }, response => {
      res.writeHead(response.statusCode, response.headers);
      response.pipe(res);
    });
    req.pipe(upstream);
  }));

  const send = (port, localAddress, route, spoofed) => new Promise((resolve, reject) => {
    const req = request({
      host: '127.0.0.1', port, localAddress, method: 'POST', path: '/api/auth/' + route,
      headers: { 'content-type': 'application/json', 'content-length': '2', 'x-forwarded-for': spoofed },
    }, res => {
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', reject);
    req.end('{}');
  });

  for (let i = 0; i < 20; i++) {
    assert.equal(await send(proxy, '127.0.0.3', i % 2 ? 'login' : 'register', '127.0.0.4'), 400);
  }
  assert.equal(await send(proxy, '127.0.0.3', 'login', '127.0.0.5'), 429);
  assert.equal(await send(proxy, '127.0.0.4', 'register', '127.0.0.3'), 400);
  assert.equal(await send(api, '127.0.0.3', 'login', '127.0.0.4'), 429);
});
