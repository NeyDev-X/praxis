const day = 24 * 60;
const start = 9 * 60;
const maxDelay = day - start - 1;
const meeting = { name: 'Meeting (fixed)', start: 10 * 60 + 30, end: 11 * 60 };
const tasks = [
  { name: 'Research', duration: 30 },
  { name: 'Writing', duration: 45 },
];
const usage = 'Usage: node praxis.mjs [--delay MINUTES | --help]';

function clock(minutes) {
  const time = minutes % day;
  const pad = value => String(value).padStart(2, '0');
  return `${pad(Math.floor(time / 60))}:${pad(time % 60)}${minutes >= day ? ' (next day)' : ''}`;
}

function plan(ready) {
  const blocks = [meeting];
  let cursor = ready;
  let deferral;
  for (const { name, duration } of tasks) {
    if (cursor < meeting.end && cursor + duration > meeting.start) {
      const remaining = meeting.start - cursor;
      const reason = ready < meeting.start
        ? `needs ${duration} minutes, but only ${remaining} remain before the meeting.`
        : 'the meeting is in progress at the ready time.';
      deferral = `Deferred ${name}: ${reason}`;
      cursor = meeting.end;
    }
    blocks.push({ name, start: cursor, end: cursor + duration });
    cursor += duration;
  }
  blocks.sort((a, b) => a.start - b.start);
  const lines = [`Ready at ${clock(ready)}`, ...blocks.map(block =>
    `${clock(block.start)}–${clock(block.end)} ${block.name}`)];
  if (deferral) lines.push(deferral);
  return lines.join('\n');
}

function fail(message) {
  console.error(`Error: ${message}\n${usage}`);
  return 2;
}

function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    const taskSummary = tasks.map(({ name, duration }) => `${name} (${duration} min)`).join(' then ');
    console.log(`${usage}\n\nPlan ${taskSummary} around the ${clock(meeting.start)}–${clock(meeting.end)} meeting.\n`
      + `MINUTES delays the ${clock(start)} start by an integer from 0 to ${maxDelay} (default: 0).`);
    return 0;
  }
  let delay = 0;
  if (args.length !== 0) {
    if (args.length !== 2 || args[0] !== '--delay') {
      return fail('expected no arguments, --help, or --delay MINUTES.');
    }
    const value = args[1];
    delay = Number(value);
    if (!value || /[^0-9]/.test(value) || delay > maxDelay) {
      return fail(`--delay requires an integer from 0 to ${maxDelay}.`);
    }
  }
  console.log(plan(start + delay));
  return 0;
}

process.exitCode = main(process.argv.slice(2));
