import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const app=readFileSync('public/app.js','utf8');
const shared=readFileSync('netlify/lib/shared.mjs','utf8');
const config=readFileSync('netlify.toml','utf8');
const html=readFileSync('public/index.html','utf8');
test('all six unique station IDs are present in the mission set',()=>{
  const chunk=app.slice(app.indexOf('const STATIONS='),app.indexOf('const defaultProgress='));
  const found=[...chunk.matchAll(/\{id:'([a-z]+)'/g)].map(x=>x[1]);
  assert.deepEqual(found,['regal','plan','gespraech','terminal','budget','umwelt']);
});
test('the exact worksheet categories are represented',()=>{
  ['Hauptaufgabe des Einkaufs','Drei Kernaufgaben','Drei typische Jobs','Zwei wirtschaftliche Ziele','Soziale / ökologische Ziele'].forEach(x=>assert.ok(app.includes(x)));
});
test('teacher code, no generic AUTH key, and cloud auth endpoints',()=>{
  assert.ok(shared.includes('TEACHER_ACCESS_CODE')===false);
  assert.ok(readFileSync('netlify/functions/admin.mjs','utf8').includes('TEACHER_ACCESS_CODE'));
  assert.ok(!config.includes('AUTH='));
  ['auth.mjs','admin.mjs','progress.mjs'].forEach(x=>assert.ok(existsSync('netlify/functions/'+x)));
});
test('Netlify builds dist and the device selector is present',()=>{
  assert.match(config,/publish = "dist"/);
  assert.match(html,/id="sceneWrap"/);
  assert.match(app,/data-device="mobile"/);
  assert.match(app,/data-device="desktop"/);
});
