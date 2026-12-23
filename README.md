# Praxis

A personal scheduling project for getting back on track after interruptions.

**Status: runnable CLI prototype.** See how a delayed start changes a fixed morning plan. All you need is Node.js (tested on v26); there is nothing to install.

## Run the first experiment

```sh
node praxis.mjs --delay 25
```

```text
Ready at 09:25
09:25–09:55 Research
10:30–11:00 Meeting (fixed)
11:00–11:45 Writing
Deferred Writing: needs 45 minutes, but only 35 remain before the meeting.
```

Research (30 minutes) always comes before Writing (45 minutes). Neither task is split. If the next task overlaps the fixed meeting, it moves to 11:00. A task can end exactly at 10:30.

| Command | What it does |
| --- | --- |
| `node praxis.mjs` | Show the plan with no delay. |
| `node praxis.mjs --delay MINUTES` | Start that many minutes after 09:00. Use digits only, from `0` to `899` (23:59). Work can finish the next day. |
| `node praxis.mjs --help` | Show usage and the accepted range. |
| `node --test praxis.test.mjs` | Run the CLI tests. |

Invalid arguments print an error and usage to stderr, return exit code `2`, and produce no schedule.

## Limits

The delay is the only input. The prototype models one interruption before work starts; it does not read a calendar, track work in progress, or save anything.

## How I'll evaluate it

For a future experiment, compare a fixed agenda with a scheduler that replans after each interruption. Use the same simulated delays for both and measure completed work, missed deadlines and schedule changes. Check that no activity overlaps a fixed appointment or starts before its prerequisites finish.
