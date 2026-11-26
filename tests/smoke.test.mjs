import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {STATIONS,HOTSPOTS,CATEGORIES,SCRIPT_HINTS,CLUE_NAMES,PUZZLE_PIN} from '../public/adventure-data.js';
import {getScene,ORDER_TASKS,JOB_ROLES} from '../public/story.js';
const app=readFileSync('public/app.js','utf8');
const shared=readFileSync('netlify/lib/shared.mjs','utf8');
const config=readFileSync('netlify.toml','utf8');
const html=readFileSync('public/index.html','utf8');
test('exactly six worksheet missions, and ten accessible hotspots',()=>{
 assert.deepEqual(STATIONS.map(s=>s.id),['regal','plan','gespraech','terminal','budget','umwelt']);
 assert.equal(HOTSPOTS.length,10);
 assert.ok(HOTSPOTS.every(p=>p.x>=450&&p.x<=1030&&p.y>=335&&p.y<=865));
 assert.equal(new Set(HOTSPOTS.map(s=>s.id)).size,HOTSPOTS.length);
});
test('all worksheet topics and full factual hints are covered',()=>{
 assert.equal(CATEGORIES.length,5);
 assert.ok(SCRIPT_HINTS.regal[0][1].includes('Materialien, Waren und Dienstleistungen'));
 for(const m of STATIONS)assert.ok(SCRIPT_HINTS[m.id]?.length);
 assert.equal(SCRIPT_HINTS.plan.length,3);
 assert.equal(SCRIPT_HINTS.terminal.length,3);
 assert.equal(SCRIPT_HINTS.budget.length,2);
 assert.equal(ORDER_TASKS.length,3);
 assert.equal(JOB_ROLES.length,3);
});
test('story contains privacy choices, a multi-step puzzle and conflict decisions',()=>{
 const empty={clues:[]};
 const drawer=getScene('schublade','oeffnen',empty);
 assert.match(drawer.text,/Erlaubnis/);
 const withPermission=getScene('schublade','oeffnen',{clues:['drawerok']});
 assert.match(withPermission.text,/Schlüssel/);
 const accessible=getScene('schublade','oeffnen',{clues:['drawerok','key']});
 assert.match(accessible.text,new RegExp(PUZZLE_PIN));
 assert.equal(getScene('terminal','login',{clues:['permission','accesscard']}).puzzle,'pin');
 assert.ok(getScene('brief','start',empty).options.some(x=>x.label.includes('privaten')));
 for(const id of ['gespraech','budget','umwelt'])assert.ok(getScene(id,'wahl',empty).options.length>=2);
});
test('tracking and cloud back-end have matching evidence names',()=>{
 for(const name of Object.keys(CLUE_NAMES))assert.ok(shared.includes(`'${name}'`));
 assert.ok(app.includes('getScene('));
 assert.ok(app.includes('scriptHintBtn'));
 assert.ok(readFileSync('netlify/functions/progress.mjs','utf8').includes('clues:'));
});
test('teacher access, no generic AUTH key, and Netlify deployment',()=>{
 assert.ok(readFileSync('netlify/functions/admin.mjs','utf8').includes('TEACHER_ACCESS_CODE'));
 assert.ok(!config.includes('AUTH='));
 ['auth.mjs','admin.mjs','progress.mjs'].forEach(x=>assert.ok(existsSync('netlify/functions/'+x)));
 assert.match(config,/publish = "dist"/);
 assert.match(html,/id="sceneWrap"/);
 assert.match(app,/data-device="mobile"/);
 assert.match(app,/data-device="desktop"/);
});
