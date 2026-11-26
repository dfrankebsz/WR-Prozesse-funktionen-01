import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {STATIONS,PEOPLE,HOTSPOTS,CATEGORIES,SCRIPT_HINTS,CLUE_NAMES,PUZZLE_PIN} from '../public/adventure-data.js';
import {INTERVIEWS,QUESTIONS} from '../public/interviews.js';
import {getScene,ORDER_TASKS,JOB_ROLES,JOB_TASKS} from '../public/story.js';
import {CLUES,MISSIONS} from '../netlify/lib/shared.mjs';
const app=readFileSync('public/app.js','utf8');
const html=readFileSync('public/index.html','utf8');
const config=readFileSync('netlify.toml','utf8');
test('six restored, standalone mini-missions with original format diversity',()=>{
 assert.deepEqual(STATIONS.map(x=>x.id),MISSIONS);
 assert.deepEqual(STATIONS.map(x=>x.type),['multi','order','single','match','single','multi']);
 assert.ok(STATIONS.every(x=>x.question&&x.success));
 assert.equal(ORDER_TASKS.length,3);assert.equal(JOB_ROLES.length,3);assert.equal(JOB_TASKS.length,3);
});
test('interviews are separate and have exactly four questions, limited knowledge',()=>{
 assert.equal(PEOPLE.length,4);assert.equal(QUESTIONS.length,4);
 assert.ok(PEOPLE.every(p=>p.id in INTERVIEWS));
 assert.ok(!INTERVIEWS.roth.answers.main);assert.ok(!INTERVIEWS.neumann.answers.main);
 assert.ok(!INTERVIEWS.jule.answers.main);assert.ok(!INTERVIEWS.jule.answers.tasks);
 assert.match(INTERVIEWS.kaya.answers.main.text,/Material|Beschaffung|Druckfarben/);
 assert.match(INTERVIEWS.roth.answers.tasks.text,/Material|Warenbedarf/);
 assert.ok(INTERVIEWS.neumann.answers.tasks.text.includes('Bestellungen'));
 assert.ok(INTERVIEWS.kaya.answers.goals.text.includes('faire'));
});
test('script topics have voluntary exact wording and interview supplies them',()=>{
 assert.equal(CATEGORIES.length,5);
 assert.equal(SCRIPT_HINTS.haupt.length,1);assert.equal(SCRIPT_HINTS.aufgaben.length,3);
 assert.equal(SCRIPT_HINTS.jobs.length,3);assert.equal(SCRIPT_HINTS.oekonomisch.length,2);
 assert.equal(SCRIPT_HINTS.nachhaltig.length,1);
 assert.match(SCRIPT_HINTS.haupt[0][1],/Materialien, Waren und Dienstleistungen/);
 assert.match(app,/script-hint hidden/);assert.match(app,/openScriptGuide/);
});
test('bonus puzzle is optional and does not require interviews or permission',()=>{
 assert.equal(HOTSPOTS.length,12);assert.equal(HOTSPOTS.filter(x=>x.kind==='person').length,4);
 assert.equal(HOTSPOTS.filter(x=>x.kind==='object').length,8);
 assert.ok(HOTSPOTS.every(x=>x.x>=450&&x.x<=1060&&x.y>=335&&x.y<=865));
 assert.match(getScene('schublade','oeffnen',{clues:[]}).text,/Schlüssel/);
 assert.match(getScene('schublade','oeffnen',{clues:['key']}).text,new RegExp(PUZZLE_PIN));
 assert.equal(getScene('terminal','login').puzzle,'pin');
 assert.ok(getScene('brief','start').options.some(x=>x.label.includes('Vertraulichen')));
 assert.ok(getScene('budget','start').options.length>=3);
 assert.ok(getScene('umwelt','start').options.length>=2);
 assert.doesNotMatch(app.slice(app.indexOf('function showInterview'),app.indexOf('function showObjectScene')),/permission|drawerok|accesscard/);
});
test('evidence allowlist compatible with Netlify Blobs',()=>{
 for(const clue of Object.keys(CLUE_NAMES))assert.ok(CLUES.includes(clue),clue);
 assert.match(app,/showInterview/);assert.match(app,/openMission/);assert.match(app,/showObjectScene/);
 assert.match(readFileSync('netlify/functions/progress.mjs','utf8'),/clues:/);
});
test('teacher code, GitHub Netlify build and mobile selection',()=>{
 assert.match(readFileSync('netlify/functions/admin.mjs','utf8'),/TEACHER_ACCESS_CODE/);
 assert.doesNotMatch(config,/AUTH\s*=/);
 for(const file of ['auth.mjs','admin.mjs','progress.mjs'])assert.ok(existsSync('netlify/functions/'+file));
 assert.match(config,/publish = "dist"/);
 assert.match(html,/id="interviewList"/);assert.match(html,/id="questList"/);assert.match(html,/id="scriptGuideBtn"/);
 assert.match(app,/data-device="mobile"/);assert.match(app,/data-device="desktop"/);
});
