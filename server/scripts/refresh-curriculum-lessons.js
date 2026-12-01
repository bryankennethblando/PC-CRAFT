import { pathToFileURL } from 'node:url';
import { createPool, loadConfig, transaction } from '../config/db.js';
import { readCurriculum } from './import-curriculum.js';

// Content hashes and reading times from the initial import.
const previousLessons = [
  ['01.1', 6, '37c16fcd38305f91ef597e125c07673986c21bdf3ebbe2b8393011ba102f9b16'],
  ['01.2', 6, '8bfeb78c30c7140408bd924df71fb171f34cad27641754e4aee13ec6aad6a98c'],
  ['01.3', 5, 'cf17ea020aa9d6a518c8a6d039136088d721586944229c0688c5b804eff7b66e'],
  ['02.1', 6, 'ae0e3708c981387ad3c20255d76baef738478a5a5af651cf61dbf6e8f753b444'],
  ['02.2', 7, 'cdd88921ae2d17c1b91ed4f70b5037b01e4887bf32a6e76434c76c05c81dc65f'],
  ['02.3', 6, '489410ff80d406f0e7e88196f26459df143c27feaaca2acbe5001ac8c43c786c'],
  ['02.4', 7, 'ee75e88c27ad477969b75a359a23c5d6d67ecaae49eec91df10d82e7db32173f'],
  ['03.1', 6, '5c408baaee4b62a0be65fb47d0af29dade166bfcb9391ccce02320601fab1909'],
  ['03.2', 7, '430d1408f13cbddb1bd9fa5b60c687c0e2ed99b6d9c4ccde612ed5d6c0115edf'],
  ['03.3', 6, '4f3d6de9a2ced7dd70491eb435295200e46fe2394131e6eddb0cc04f6e9bea4c'],
  ['03.4', 7, '9287ac2c80d21cc4de667c25ea91374fa247e881483076d96a0fd2edcfe0242e'],
  ['03.5', 6, '1c2a18cc34f851ddacd3559c656d7c24407a96dfd7436d70b0d8a68d762e15bd'],
  ['04.1', 6, '651faff0e2c389555d1be82694e24b28f2338946213113cfa85ff11f37ec1809'],
  ['04.2', 5, '517153ea1a6d55b3145547599f2308336c4ab998b3e7802e89a2e89da36f7f77'],
  ['04.3', 6, '12bd01e46dda5eb800b742b21d867f8c40a7dbe2f1bdee6e6f14c59b123cdcff'],
  ['04.4', 6, 'd735940bb57bafdd28ed70e597b398e4347f3e22d8db00acf69858ca51d10b06'],
  ['05.1', 5, '76b07e9f2df14f1e75a258f0073a38a6c3eca2e58a1ab07987ce721a10d981c2'],
  ['05.2', 7, 'adddd3ee258a567160405eac0b742441bb717cb01f602cc92a0d1eaf2e86ee8a'],
  ['05.3', 6, '180071cef6d908f116d46e89d8deb995739fef801b9004990d94c82c0a8907e2'],
  ['05.4', 6, '927a91dcd356039bac4121c633dec2240b812469fb0cdf9d26918ff06f890613'],
  ['06.1', 6, '0bf2f51a50527f36c15680a953f1aaf50d2697460c0fda8f125d37e0467e444c'],
  ['06.2', 5, '0277379827952c1d5214b346dd5a22cec307f1d6793e44db2cc0616c7668eac0'],
  ['06.3', 7, '782e602439abef573f445380d972e9a586dd1b2a064be106cb1b83f5de3abcc3'],
  ['06.4', 6, '4b1f6720bfee01595a0cc580cb0d6cfb2b0333dac86e307509fb7be670cf8506'],
  ['06.5', 6, 'f144f08c0425d452c50d2b98d32f60dea08b990823c6f5aa36a8d4bcb0fd0f62'],
];
const previousByKey = new Map(previousLessons.map(([number, minutes, hash]) =>
  ['pc-craft-lesson-' + number, { minutes, hash }]));

export async function refreshCurriculumLessons(pool) {
  const modules = await readCurriculum();
  return transaction(pool, async db => {
    let updated = 0;
    const skipped = [];
    for (const module of modules) {
      for (const lesson of module.lessons) {
        const previous = previousByKey.get(lesson.source_key);
        const [result] = await db.execute(`
          UPDATE lessons l JOIN modules m USING (module_id)
          SET l.content = ?, l.reading_minutes = ?
          WHERE l.source_key = ? AND m.source_key = ?
            AND CAST(l.title AS BINARY) = CAST(? AS BINARY)
            AND CAST(l.learning_objective AS BINARY) <=> CAST(? AS BINARY)
            AND l.sort_order = ? AND l.reading_minutes = ?
            AND SHA2(l.content, 256) = ?`, [
          lesson.content, lesson.reading_minutes, lesson.source_key, module.source_key,
          lesson.title, lesson.learning_objective, lesson.sort_order, previous.minutes, previous.hash,
        ]);
        updated += result.affectedRows;
        if (result.affectedRows === 0) skipped.push(lesson.source_key);
      }
    }
    return { updated, skipped };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const pool = createPool(loadConfig().database);
    try {
      console.log(await refreshCurriculumLessons(pool));
    } finally {
      await pool.end();
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
