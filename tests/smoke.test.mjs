import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {STATIONS,PEOPLE,HOTSPOTS,CATEGORIES,SCRIPT_HINTS,CLUE_NAMES} from '../public/adventure-data.js';
import {INTERVIEWS,QUESTIONS} from '../public/interviews.js';
import {ORDER_TASKS,JOB_ROLES,JOB_TASKS} from '../public/mission-data.js';
import {CLUES,MISSIONS} from '../netlify/lib/shared.mjs';
const app=readFileSync('public/app.js','utf8');
const html=readFileSync('public/index.html','utf8');
const css=readFileSync('public/styles.css','utf8');
const config=readFileSync('netlify.toml','utf8');

test('six standalone mini-missions remain intact',()=>{
 assert.deepEqual(STATIONS.map(x=>x.id),MISSIONS);
 assert.deepEqual(STATIONS.map(x=>x.type),['multi','order','single','match','single','multi']);
 assert.ok(STATIONS.every(x=>x.question&&x.success));
 assert.equal(ORDER_TASKS.length,3);assert.equal(JOB_ROLES.length,3);assert.equal(JOB_TASKS.length,3);
});

test('interviews are separate and use four fixed questions with limited knowledge',()=>{
 assert.equal(PEOPLE.length,4);assert.equal(QUESTIONS.length,4);
 assert.ok(PEOPLE.every(p=>p.id in INTERVIEWS));
 assert.ok(!INTERVIEWS.roth.answers.main);assert.ok(!INTERVIEWS.neumann.answers.main);
 assert.ok(!INTERVIEWS.jule.answers.main);assert.ok(!INTERVIEWS.jule.answers.tasks);
 assert.match(INTERVIEWS.kaya.answers.main.text,/Material|Beschaffung|Druckfarben/);
 assert.match(INTERVIEWS.roth.answers.tasks.text,/Material|Warenbedarf/);
 assert.ok(INTERVIEWS.neumann.answers.tasks.text.includes('Bestellungen'));
 assert.ok(INTERVIEWS.kaya.answers.goals.text.includes('faire'));
});

test('only persons are interactive in the room and questions can be marked as asked',()=>{
 assert.equal(HOTSPOTS.length,4);
 assert.ok(HOTSPOTS.every(x=>x.kind==='person'));
 assert.ok(HOTSPOTS.every(x=>x.approach&&x.hit&&x.face&&x.x>0&&x.x<1586));
 assert.match(app,/ask-\$\{personId\}-\$\{question\}/);
 assert.match(app,/story-choice \$\{asked\?'asked':''\}/);
 assert.match(css,/\.story-choice\.asked/);
 assert.match(html,/bereits gestellte Fragen werden farblich markiert/i);
});

test('script topics have voluntary exact wording and interview supplies them',()=>{
 assert.equal(CATEGORIES.length,5);
 assert.equal(SCRIPT_HINTS.haupt.length,1);assert.equal(SCRIPT_HINTS.aufgaben.length,3);
 assert.equal(SCRIPT_HINTS.jobs.length,3);assert.equal(SCRIPT_HINTS.oekonomisch.length,2);
 assert.equal(SCRIPT_HINTS.nachhaltig.length,1);
 assert.match(SCRIPT_HINTS.haupt[0][1],/Materialien, Waren und Dienstleistungen/);
 assert.match(app,/script-hint hidden/);assert.match(app,/openScriptGuide/);
});

test('clue allowlist stays compatible with Netlify Blobs',()=>{
 for(const clue of Object.keys(CLUE_NAMES))assert.ok(CLUES.includes(clue),clue);
 assert.match(app,/showInterview/);assert.match(app,/openMission/);assert.doesNotMatch(app,/showObjectScene/);
 assert.doesNotMatch(app,/Nähern Sie sich einer Person oder einem Gegenstand/);
 assert.match(readFileSync('netlify/functions/progress.mjs','utf8'),/clues:/);
});

test('teacher code, GitHub Netlify build and device selection remain available',()=>{
 assert.match(readFileSync('netlify/functions/admin.mjs','utf8'),/TEACHER_ACCESS_CODE/);
 assert.doesNotMatch(config,/AUTH\s*=/);
 for(const file of ['auth.mjs','admin.mjs','progress.mjs'])assert.ok(existsSync('netlify/functions/'+file));
 assert.match(config,/publish = "dist"/);
 assert.match(html,/id="interviewList"/);assert.match(html,/id="questList"/);assert.match(html,/id="scriptGuideBtn"/);
 assert.match(app,/data-device="mobile"/);assert.match(app,/data-device="desktop"/);
});
