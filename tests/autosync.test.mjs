// Run: node --test tests/
// The scheduler relies on autosync.mjs --parse-only to save captures server-side; this checks
// that mode parses a capture and never touches Google.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUTOSYNC = path.join(root, 'roster_manager', 'app', 'autosync.mjs');

const H = ['Start Date','Day','Flight Number','Sector','A/C','Duty','Pairing Duty','Rpt','STD','STA','Sign Off','Flt Time','Duty Time','Hotel','Training','Remarks'];
const R = (...c) => c.map(t => ({ t: String(t ?? '') }));
const capture = {
  format: 'prm-capture', period: { start: '2026-11-01', end: '2026-11-28' },
  frames: [{ text: 'Roster Report\nTimes shown are in Port Local times', tables: [{ rows: [
    H.map(t => ({ t, h: 1 })),
    R('05NOV26','WED','VA 900','MEL SYD','73H','FLY','FO','2000','2100','2230','','02:30','','','',''),
    R('','','VA 901','SYD BNE','73H','FLY','FO','','2330','0115','','01:45','','','',''),
  ] }] }],
};

function runParseOnly(captureObj, settings = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prm-parse-'));
  const capF = path.join(dir, 'cap.json'), setF = path.join(dir, 'set.json'), outF = path.join(dir, 'out.json');
  fs.writeFileSync(capF, JSON.stringify(captureObj));
  fs.writeFileSync(setF, JSON.stringify(settings));
  execFileSync(process.execPath, [AUTOSYNC, capF, setF, outF, '--parse-only'], { timeout: 60000 });
  return JSON.parse(fs.readFileSync(outF, 'utf8'));
}

test('autosync.mjs --parse-only parses a capture without any Google calls', () => {
  const out = runParseOnly(capture);
  assert.equal(out.ok, true);
  assert.equal(out.parserId, 'sabre-roster-report');
  assert.equal(out.duties.length, 2);
  assert.equal(out.duties[0].flightNumber, 'VA900');
  assert.equal(out.duties[0].start.dt, '2026-11-05T21:00');
  assert.equal(out.duties[1].end.dt, '2026-11-06T01:15', 'overnight arrival shifted to the next day');
});

test('autosync.mjs --parse-only reports an empty period cleanly', () => {
  const out = runParseOnly({ ...capture, frames: [{ text: 'Roster Report\nTimes shown are in Port Local times', tables: [{ rows: [H.map(t => ({ t, h: 1 }))] }] }] });
  assert.equal(out.ok, true);
  assert.deepEqual(out.duties, []);
});
