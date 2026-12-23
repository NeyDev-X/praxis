import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./praxis.mjs', import.meta.url));
const meeting = '10:30–11:00 Meeting (fixed)';
const usage = 'Usage: node praxis.mjs [--delay MINUTES | --help]';

function expectRun(args, status, lines = [], errors = []) {
  const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
  assert.ifError(result.error);
  assert.deepEqual({ status: result.status, stdout: result.stdout, stderr: result.stderr }, {
    status, stdout: lines.map(line => `${line}\n`).join(''),
    stderr: errors.map(line => `${line}\n`).join(''),
  });
}

test('no delay schedules both tasks before the fixed meeting', () => {
  expectRun([], 0, ['Ready at 09:00', '09:00–09:30 Research', '09:30–10:15 Writing', meeting]);
});

test('the README interruption defers writing and explains the shortfall', () => {
  expectRun(['--delay', '25'], 0, [
    'Ready at 09:25', '09:25–09:55 Research', meeting, '11:00–11:45 Writing',
    'Deferred Writing: needs 45 minutes, but only 35 remain before the meeting.',
  ]);
});

test('a task ending exactly at the meeting start fits', () => {
  expectRun(['--delay', '15'], 0, ['Ready at 09:15', '09:15–09:45 Research', '09:45–10:30 Writing', meeting]);
});

test('writing is deferred when research leaves no time before the meeting', () => {
  expectRun(['--delay', '60'], 0, [
    'Ready at 10:00', '10:00–10:30 Research', meeting, '11:00–11:45 Writing',
    'Deferred Writing: needs 45 minutes, but only 0 remain before the meeting.',
  ]);
});

test('research cannot be split, and writing still comes after it', () => {
  expectRun(['--delay', '61'], 0, [
    'Ready at 10:01', meeting, '11:00–11:30 Research', '11:30–12:15 Writing',
    'Deferred Research: needs 30 minutes, but only 29 remain before the meeting.',
  ]);
});

test('the meeting start is busy but its exact end is available', () => {
  for (const [delay, ready] of [['90', '10:30'], ['105', '10:45']]) {
    expectRun(['--delay', delay], 0, [
      `Ready at ${ready}`, meeting, '11:00–11:30 Research', '11:30–12:15 Writing',
      'Deferred Research: the meeting is in progress at the ready time.',
    ]);
  }
  expectRun(['--delay', '120'], 0, ['Ready at 11:00', meeting, '11:00–11:30 Research', '11:30–12:15 Writing']);
});

test('the latest ready time labels work that rolls into the next day', () => {
  expectRun(['--delay', '899'], 0, [
    'Ready at 23:59', meeting, '23:59–00:29 (next day) Research',
    '00:29 (next day)–01:14 (next day) Writing',
  ]);
});

test('invalid inputs fail without printing a schedule', () => {
  for (const value of ['-1', '1.5', '900', '9007199254740993', '1e2', '', ' 25', 'abc']) {
    expectRun(['--delay', value], 2, [], ['Error: --delay requires an integer from 0 to 899.', usage]);
  }
  for (const args of [['--delay'], ['--unknown'], ['--help', '--delay', '25'], ['--delay', '0', '--delay', '25']]) {
    expectRun(args, 2, [], ['Error: expected no arguments, --help, or --delay MINUTES.', usage]);
  }
});

test('--help documents the default and range without printing a schedule', () => {
  expectRun(['--help'], 0, [
    usage,
    '',
    'Plan Research (30 min) then Writing (45 min) around the 10:30–11:00 meeting.',
    'MINUTES delays the 09:00 start by an integer from 0 to 899 (default: 0).',
  ]);
});
