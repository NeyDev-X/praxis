# Praxis roadmap

Build the scheduling core and learn which policies help before investing in the interface or AI. The Node CLI is the only completed milestone; the rest are ordered proposals, not release commitments.

## Milestones and acceptance criteria

### 1. Current prototype — available

- Run the dependency-free [CLI](README.md) with a delayed start and show what moves around a fixed meeting and why.
- Acceptance: the CLI tests cover the sample, meeting and day boundaries, help, and input errors.

### 2. Configurable tasks and constraints

- Define local input for tasks, estimates, prerequisites, priorities, deadlines, fixed commitments, availability, and energy preferences.
- Acceptance: a checked-in example defines its own plan; invalid references, cycles, and malformed time windows are rejected with actionable messages. A valid but infeasible plan names the work left unscheduled.

### 3. Scheduling policies and optimization

- Compare FIFO, highest priority first, and earliest deadline first with an OR-Tools optimization candidate under the same constraints and objective definitions.
- Acceptance: all policies use one scheduling contract and feasibility checker; small fixtures verify boundary cases, expected ordering, and infeasibility or solver timeouts without silently breaking constraints.

### 4. Simulate thousands of scenarios

- Generate reproducible workdays and disruption traces, including late starts, overruns, and sudden changes to availability.
- Acceptance: replay at least 2,000 paired seeded scenarios and export inputs, settings, and per-run outcomes, including failures, using the [evaluation protocol](docs/EVALUATION.md).

### 5. Comparative analytics

- Report trade-offs among completion, deadlines, schedule stability, and computation time against a fixed-agenda baseline.
- Acceptance: regenerate a comparison from saved results, show denominators and failure rates, and explain where each policy does worse as well as better.

### 6. Persistence and API

- Save plans, confirmed revisions, and work history locally; expose validated operations to clients.
- Acceptance: restart and recover an approved plan, export/import it, and show that a rejected proposal leaves it unchanged. The API calls the existing scheduling core rather than reimplementing it.

### 7. Interactive web app / PWA

- Add an inbox, co-planning, schedule review, Focus Mode, replanning, and a short end-of-day review.
- Acceptance: complete the capture-to-review journey without a network connection after installation; see and approve changes before they replace a plan.

### 8. Optional AI

- Pilot proposals for project breakdowns, permitted transcript-to-exercise drafts, and source-backed rules from books or Markdown.
- Acceptance: declining a suggestion changes no saved plan; accepting one goes through normal validation. The full manual workflow still works offline without accounts or subscriptions.

## Initial independent development estimate

These are estimated hours of work, not time elapsed, a delivery date, or a commitment. They are grouped by workstream rather than allocated to individual milestones.

| Workstream | Hours |
| --- | ---: |
| Architecture and data modeling | 20 |
| Scheduling and optimization | 45 |
| Simulation and analytics | 35 |
| Backend and APIs | 30 |
| Frontend and visualization | 35 |
| Tests and optimization | 25 |
| Documentation and deployment | 10 |
| **Total** | **200** |

Re-estimate after the policy comparison and before committing to a production stack. See the [product direction](docs/PRODUCT.md) and [architecture](docs/ARCHITECTURE.md).
