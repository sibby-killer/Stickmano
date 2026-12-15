# 03 — Build and hand over

Input: approved plan. Output: the requested workspace at the location chosen by the user.

1. Preserve the source workspace. Create folders and files from the approved map. Do not assume the kit folder itself is the target.
2. Put a human README and a concise agent entry file at the root. Tell humans how to use it with an agent that does not automatically load root instructions.
3. Fill contracts with real instructions and actual paths, not a shell of empty directories. Use templates only after adapting them to the task. Mark unknowns explicitly.
4. Include a source catalog, editable project context, per-run output location, status/decision log and clearly labelled examples where helpful.
5. Keep secrets and private records out of distributable copies. Link to sources where appropriate; avoid copying large proprietary material.
6. Check every local path in the entry and contracts. Leave the workspace in an honest state: not started/in progress/blocked/complete, what was tested, and the next step.
7. Create a ZIP when the user wants to transfer the folder. Review its contents first and exclude private files, generated caches and credentials. Never make files public without approval.

**Gate:** User reviews the deliverable before it is used externally. Proceed to the walk test.
