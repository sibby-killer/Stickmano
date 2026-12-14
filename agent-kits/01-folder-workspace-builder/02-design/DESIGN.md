# 02 — Design the context map

Inputs: approved project brief, inventory if applicable. Output: `work/architecture.md` containing:
- A short purpose and success criteria.
- A tree of folders and a one-line purpose for every file/folder; keep it as small as the job permits.
- Entry point, routing table, canonical sources and conflict/recency rule.
- Stage contracts: trigger → inputs → steps → outputs → reviewer/check → next stage. Use numbered stages only when order matters; a shelf is for same-shaped items, and a catalog points to them.
- Which content is reusable reference vs per-run state/output. A fresh agent must know what is done and what happens next without loading everything.
- Human approval for consequential actions and how to handle missing information.
- For existing content: old path → proposed destination → link impact → preservation plan; no destructive change before approval.

Use `templates/ARCHITECTURE.md` if useful. Obtain approval of the plan before changing existing material. A new empty project may be scaffolded if the user's request already authorizes it; do not overwrite existing material.
