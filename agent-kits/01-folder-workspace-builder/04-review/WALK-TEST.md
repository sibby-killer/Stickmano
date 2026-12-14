# 04 — Walk test and handover

Simulate a new agent with no chat memory, using only the target workspace. Report the evidence rather than asserting success.
1. Entry: Can it find its objective, user-facing start instructions and safe boundaries?
2. Routing: For one representative task, which exact files does it open and why?
3. Contract: Are input paths, output paths, expected format, checks and approval gates valid? Inspect all referenced relative paths.
4. Resume: Can it identify the current state and next action from a status file alone?
5. Safety: Are sources distinguished from instructions? Are secrets absent and destructive or external actions gated?
6. Independence: Can a different agent use the folder without this conversation or a particular vendor? If not, state what's missing.
7. Report: PASS / FAIL / NOT TESTED for each item; record fixes and review result. A simulated review is not a real fresh-agent test.

Only the user can approve use, publishing or deletion. Deliver the folder or ZIP with a short use instruction.
