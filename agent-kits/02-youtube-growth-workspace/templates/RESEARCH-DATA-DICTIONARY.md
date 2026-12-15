# Research dataset dictionary

Copy `RESEARCH.csv` to a dated project folder. Each row describes a candidate or comparison. All examples are hypothetical. Use actual source URLs; observation date is required when reporting view counts.

- `group_id`: researcher-defined identifier for one candidate and its comparable channel cohort.
- `role`: `candidate` or `comparison`. Exactly one candidate per group for the optional calculator.
- `title`, `channel`, `url`: actual visible title, channel, source link.
- `format`: `short`, `long` or another explicit label. Never compare unlike formats as a baseline.
- `published_date`, `observed_date`: ISO `YYYY-MM-DD`, if known.
- `views`: non-negative whole number actually observed; leave blank if unknown. Don't use estimated views.
- `topic`, `notes`: exact subtopic, format/age matching decisions, excluded uploads, view-count source, counterevidence and hypotheses.

Minimum analytic fields are group_id, role, format, dates and views. A cohort needs at least 10 usable comparable comparison rows by default. Dates must be valid; all observations in a cohort should share an observation date. The optional calculator requires comparison video ages within 50% of the candidate's age and prints skipped groups and exclusions. These are conservative configurable heuristics, not proof of matching or statistical significance. Always assess actual audience relevance and method, and do not treat the results as guarantees.
