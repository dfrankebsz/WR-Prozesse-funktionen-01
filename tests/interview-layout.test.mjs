import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {QUESTIONS} from '../public/interviews.js';
import {ROOMS} from '../public/rooms-data.js';
const css=readFileSync('public/styles.css','utf8');
const app=readFileSync('public/app.js','utf8');
test('all 5 questions remain present, last is workplace problem',()=>{
 assert.equal(QUESTIONS.length,5);
 assert.equal(QUESTIONS[4][0],'problems');
 assert.ok(QUESTIONS[4][1].includes('Schwierigkeiten'));
 for(const room of Object.values(ROOMS))for(const person of room.people)
  assert.ok(room.interviews[person.id]?.answers?.problems?.text?.length>20,person.id);
});
test('new question keeps high contrast before being asked and is scroll accessible',()=>{
 assert.match(css,/\.interview-questions \.workplace-question:not\(\.asked\)\s*\{[^}]*background:#fff0c8;[^}]*color:#182947;/s);
 assert.match(css,/\.interview-questions \.workplace-question\.asked\s*\{[^}]*color:#24173b;/s);
 assert.match(css,/\.dialog\s*\{[^}]*-webkit-overflow-scrolling:touch/s);
 assert.match(app,/scrollTop=0/);
 assert.ok(app.includes('im Gesprächsfenster nach unten scrollen'));
});
