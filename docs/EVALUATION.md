# Evaluation: does replanning help when the day changes?

Compare scheduling policies on identical simulated days. A policy is useful only if it helps people finish work without breaking constraints or moving more of the plan than necessary. **This is a proposed protocol, not an implemented benchmark or a results report.**

## What can be reproduced now

Run `node --test praxis.test.mjs` from the repository root. It checks the fixed CLI example, input errors, meeting boundaries, and midnight rollover. These are correctness tests, not evidence that an adaptive policy outperforms a fixed agenda.

## Proposed experiment

1. **Freeze the inputs.** Version a scenario manifest with the generator version, seed list, distributions, scheduling horizon, constraint mix, and disruption rates. Save each generated task set and event trace as replayable input. Use at least 2,000 synthetic scenarios, with named strata for disruption type and constraint tightness.
2. **Use a shared initial agenda.** Build a feasible initial agenda using a declared reference policy; retain its unscheduled tasks in the denominator. The fixed-agenda baseline never moves blocks: an unusable block is skipped if the task cannot finish in it. Adaptive variants start from the same agenda and replan the remaining work when an event is observed. Use a separate comparison from scratch if measuring initial schedule quality.
3. **Replay without foresight.** Give FIFO, highest priority first, earliest deadline first, and the OR-Tools candidate the same observations at the same simulated times. Bind task overruns to task IDs so order does not change sampled durations. Preserve completed work and apply the same declared interruption and resume rules. Include a no-disruption control.
4. **Freeze decision rules.** Publish tie-breakers (for example, task ID after the policy key), objective terms and weights, solver budgets and seeds, deadline semantics, and the simulated approval rule. For automated comparison, apply valid proposals immediately as an experimental assumption, not a product default.
5. **Record and score.** Use an independent validator to check the resulting timelines. Save per-scenario outcomes, timeouts, and invalid results. Record engine revision, dependency versions, commands, and hardware for timing so another run can replay the inputs and recompute the report.

## Metrics

| Measure | Definition |
| --- | --- |
| Work completed | Tasks finished by the horizon divided by all tasks in the scenario; include a priority-weighted version if weights are declared. |
| Missed deadlines | Among tasks due within the horizon, the share not completed by their deadline. |
| Schedule churn | Compare each replan with the immediately preceding agenda. Count unfinished tasks moved or dropped, and report dropped tasks separately from absolute start-time shift in minutes. |
| Constraint violations | Count violations by type and report the share of runs with any violation. A constraint-breaking schedule is a failure even if it completes more work. |
| Replan latency | Wall-clock p50 and p95 for returned decisions on the same machine, with timeout and fallback rates reported separately. |

Compute paired differences against the baseline, then report their median and spread overall and by stratum. State the denominator for each metric, distinguish zero from not applicable, and disclose policies without a scored outcome rather than hiding failed runs in averages.

## Failure and boundary checks

| Scenario | Expected check |
| --- | --- |
| No disruption; exact meeting boundaries | Adjacent blocks fit and an unchanged day does not require a replan. |
| Late start, interruption, or duration overrun | No fixed-event overlap; completed work is preserved and any move is explained. |
| No feasible slot or prerequisite unfinished | Record unscheduled work and its cause; no invented completion or broken dependency. |
| Cyclic prerequisites, missing references, or invalid windows | Reject the input with a diagnostic; test these separately from valid scheduler scenarios. |
| Solver timeout or internal error | Record the failure and any declared fallback; independently validate fallback plans. |
| Midnight rollover and exhausted horizon | Use the declared day-boundary rule and count unfinished work honestly. |

## Decide what to carry forward

- Declare acceptable latency and churn budgets before running the comparison. If the solver gives no clear benefit over the best heuristic within those budgets, keep the simpler policy as the default candidate.
- Report sensitivity to disruption rates and objective weights. Synthetic days test scheduling behavior; they do not show whether people will follow the plan or spend less time browsing.

Publish the manifest, replay command, result schema, and report generation instructions when the simulator exists. Use the findings to decide whether the optimizer earns its complexity before moving on to the [API and interface milestones](../ROADMAP.md).
