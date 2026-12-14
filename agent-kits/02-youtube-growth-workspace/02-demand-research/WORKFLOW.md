# 02 — Demand research (depth-first)

## Inputs / outputs
Input: approved channel brief. Create a dated research folder under `work/<project>/`, with a copy of `templates/RESEARCH.csv` and a short synthesis containing exact source URLs, observations, counterexamples, limitations and retrieval dates. Do not fill empty data with estimates presented as facts.

## Procedure
1. Define one micro-niche, audience and relevant format. List 5–10 seed questions/outcomes (a generated query is a hypothesis, not evidence). Agree a sensible research budget and date range.
2. Search public YouTube or use user-provided data. Start with one seed. Record actual relevant videos, then open each promising channel and record comparable recent uploads. Follow relevant channels/recommendations deeper before moving to the next seed. Explore adjacent niches with similar viewer intent, and record exact relevance rather than assuming overlap.
3. Compare like with like: Shorts vs Shorts, language, geography where known, roughly similar upload age, topic and format. Record dates and method. For each candidate, record the views and a sample of comparable recent non-candidate uploads from the same channel, preferably 10 or more and observed on the same date. State exclusions and sample size. Do not mix old evergreen videos with day-old clips without adjustment. If the sample isn't comparable, mark baseline unavailable, not zero.
4. A descriptive outlier ratio = candidate views ÷ median of comparable channel views. Example: 50,000 ÷ median 10,000 = 5× (fictional). This is a heuristic, not proof of statistical significance, virality, audience match or cause. If baseline is zero/missing/too small or candidate age differs materially, flag or omit the ratio. Use `tools/outliers.py` only after providing actual comparable numbers; its calculations do not verify the data.
5. Look for repeats across independent channels, recency and multiple instances. Collect weaker performers too; note topic, title, thumbnail/first-frame visual and probable viewer intent. Distinguish observations from explanations. Avoid claiming a topic has demand solely from one search result.
6. Build a demand map: exact cluster, count of examples, URL/date, range of outlier ratios, viewer problem, dissenting/weak examples, confidence/limits. Rank a few opportunities by audience fit, evidence strength, feasibility and factual verifiability—not just views. No fabricated numerical scores.
7. Check factual claims separately using credible primary sources. For financial topics state example assumptions and jurisdiction, cite dates, avoid misleading guarantees and personalized recommendations.

**Gate:** Present research and its limitations. User picks a topic. If no live data exists, provide clearly labelled unvalidated candidates and ask for sources or permission; do not claim demand has been validated.
