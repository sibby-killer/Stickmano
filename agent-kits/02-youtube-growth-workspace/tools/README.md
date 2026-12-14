# Optional offline outlier calculator

Python 3 standard library only. It reads a CSV you prepared from real observations. It does **not** access YouTube, validate URLs, infer private analytics or find videos. See `../templates/RESEARCH-DATA-DICTIONARY.md` first.

Example:

    python3 tools/outliers.py work/my-project/research.csv

Each group needs one candidate and (by default) 10 comparable rows, same channel/format/observation date and age within ±50% of the candidate's age. It prints a ratio of candidate views to median comparator views, the sample size and excluded rows. Change defaults only with documented reasons, e.g. `--min-sample 8 --age-tolerance 0.25`. A matching age alone does not establish audience or topic comparability; inspect those yourself. Never treat a high ratio as statistical significance or a guarantee.
