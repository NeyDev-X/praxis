# Praxis

Praxis helps you turn a project into a next action and get back on track when the day changes. The long-term direction, **Praxis Intelligence**, combines project planning with personal execution so research leads to work instead of endless browsing.

**Available today: a dependency-free Node.js scheduling CLI.** It demonstrates how a delayed start changes a fixed morning plan. Project planning, Focus Mode, and AI are proposed, not implemented.

## Run the prototype

From the repository root, with Node.js installed (tested on v26), run:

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

Research (30 minutes) always comes before Writing (45 minutes). Neither is split. Work may end exactly when the fixed meeting begins at 10:30. If the next task would overlap the meeting, it starts at 11:00 instead.

| Command | What it does |
| --- | --- |
| `node praxis.mjs` | Show the plan with the default 09:00 start. |
| `node praxis.mjs --delay 25` | Start 25 minutes later. Replace `25` with digits only, from `0` to `899` (23:59). Work can finish the next day. |
| `node praxis.mjs --help` | Show usage and the accepted range, without printing a schedule. |
| `node --test praxis.test.mjs` | Run the CLI tests. |

### Errors

For example, `node praxis.mjs --delay 900` exits with code `2`, produces no stdout, and writes this to stderr:

```text
Error: --delay requires an integer from 0 to 899.
Usage: node praxis.mjs [--delay MINUTES | --help]
```

Incorrect argument combinations, such as a missing delay value or `--help` combined with other flags, follow the same exit and output rules but start with `Error: expected no arguments, --help, or --delay MINUTES.`

## Scope and next steps

The only scheduling input is a delay before work begins. The CLI does not read a calendar, accept custom tasks, track work in progress, or save anything. The tests check schedule boundaries, invalid inputs, help, and the exact example above.

- [Roadmap](ROADMAP.md): milestones, acceptance criteria, and the initial 200-hour estimate.
- [Product](docs/PRODUCT.md): the planned experience, from captured idea to focused work and review.
- [Architecture](docs/ARCHITECTURE.md): the current CLI and proposed local design.
- [Evaluation](docs/EVALUATION.md): how future scheduling policies will be compared.

## License

[MIT](LICENSE).
