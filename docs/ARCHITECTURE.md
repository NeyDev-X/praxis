# Architecture: one scheduling core, local approval

The [current CLI](../praxis.mjs) is a single Node.js script. The layers below it are proposed boundaries, not deployed components.

## Current flow

```text
CLI arguments → help / input error, or delay → ready time in integer minutes
             → walk two fixed-order tasks around the meeting
             → sort blocks and print a timeline plus any deferral reason
```

The script uses built-in task and meeting data. It does not consult a clock, calendar, disk, or network for scheduling input. Exit status and output are the public interface covered by the [tests](../praxis.test.mjs). There is no solver, database, API, or web client.

## Proposed flow

```text
Manual input / authorized import → local draft workspace
Confirmed tasks + constraints + progress → validate → scheduling policy
                                         → candidate plan + reasons
Candidate + approved plan → compare → approve, edit, or reject
Approved revision → local history → Focus Mode and review
Work and disruption events → progress update or new scheduling proposal
```

- **Domain and time:** keep stable task and project IDs, durations, prerequisite edges, fixed intervals, availability, and plan revisions. Use half-open intervals so adjacent blocks fit. Define time-zone and day-boundary behavior before real calendar import.
- **Hard versus soft:** never overlap fixed events, start work before its prerequisites, or exceed hard availability. Treat energy fit, preferred timing, and most due dates as scored preferences; explicitly identify any hard deadlines. A valid but infeasible input yields unscheduled tasks and reasons, not a silently relaxed rule.
- **One contract:** give CLI, API, and simulator the same validated inputs, feasibility rules, and output shape. Use interchangeable policies behind that boundary; a solver is one policy, not a parallel product engine. Pin completed work when replanning and report which remaining blocks move.
- **Replay:** let the simulator drive the same core with a virtual clock and recorded events. Store experiment inputs separately from personal plans, so publication does not require user data.

## Data and approval boundaries

Keep plans, notes, and approved history on the device by default. Offer explicit import/export in a documented portable format. Logs used in experiments should use synthetic data; source imports are deliberate and retain provenance. Any future remote provider requires opt-in and a clear account of what will leave the device. No remote service is required for the core.

A proposal can be inspected without mutating an approved plan. Show moved blocks, changed priorities or rules, and unmet constraints. Approve only against the current revision and validate again on save; if the plan changed meanwhile, ask for a fresh proposal. AI suggestions use this same path and cannot commit changes or trigger outbound actions on their own.

## Technology candidates, not commitments

| Layer | Candidate and decision |
| --- | --- |
| Core and API | Python, OR-Tools, and FastAPI if the experiments justify that path. If the core moves, replace the prototype implementation rather than maintaining two production engines. |
| Local storage | SQLite for approved state and history; document portable exports independently of the database. |
| Simulation and analysis | SimPy for event replay if needed; evaluate Parquet for result files and Polars or DuckDB for analysis rather than requiring both. |
| Interface | React with TypeScript for an offline-capable web app; consider ECharts for comparison views. Validate offline storage and recovery before committing to a PWA architecture. |
| Assistance | Consider local AI or later ML only when a specific feature can be evaluated against the manual workflow. |

See the [roadmap](../ROADMAP.md) for when to make these decisions and the [evaluation plan](EVALUATION.md) for how to compare policies.
