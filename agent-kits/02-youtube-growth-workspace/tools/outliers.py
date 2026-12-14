#!/usr/bin/env python3
"""Describe channel-relative view ratios from user-supplied CSV; does not fetch data."""
import argparse, csv, datetime as dt, statistics, sys
from collections import defaultdict

REQUIRED = {'group_id','role','channel','format','published_date','observed_date','views'}

def valid_row(row):
    try:
        views = int(row['views'])
        pub = dt.date.fromisoformat(row['published_date'])
        observed = dt.date.fromisoformat(row['observed_date'])
        if views < 0 or observed < pub or not row['channel'].strip() or not row['format'].strip():
            return None
        return views, (observed-pub).days
    except (ValueError, TypeError, KeyError):
        return None

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_file', help='CSV following templates/RESEARCH.csv')
    parser.add_argument('--min-sample', type=int, default=10)
    parser.add_argument('--age-tolerance', type=float, default=0.5, help='relative age difference (default 0.5)')
    args = parser.parse_args()
    if args.min_sample < 1 or not 0 <= args.age_tolerance <= 1:
        parser.error('min-sample must be positive and age-tolerance must be from 0 to 1')
    try:
        with open(args.csv_file, newline='', encoding='utf-8-sig') as f:
            reader=csv.DictReader(f)
            missing=REQUIRED-set(reader.fieldnames or [])
            if missing:
                print('Missing columns: '+', '.join(sorted(missing)), file=sys.stderr);return 2
            rows=list(reader)
    except (OSError, csv.Error) as exc:
        print(f'Cannot read CSV: {exc}', file=sys.stderr);return 2
    groups=defaultdict(list)
    for row in rows:
        groups[(row.get('group_id') or '').strip()].append(row)
    for group, items in sorted(groups.items()):
        candidates=[r for r in items if (r.get('role') or '').strip().lower()=='candidate']
        if not group or len(candidates)!=1:
            print(f'{group or "<empty group>"}: SKIP — need a group ID and exactly one candidate');continue
        c=candidates[0]; v=valid_row(c)
        if v is None or v[1]<1:
            print(f'{group}: SKIP — candidate must have valid data and be at least one day old');continue
        usable=[]; excluded=0
        for r in items:
            if (r.get('role') or '').strip().lower()!='comparison':continue
            x=valid_row(r)
            same=(r.get('channel','').strip().casefold()==c['channel'].strip().casefold() and
                  r.get('format','').strip().casefold()==c['format'].strip().casefold() and
                  r.get('observed_date','')==c['observed_date'])
            if x is None or not same or abs(x[1]-v[1])/v[1]>args.age_tolerance:
                excluded+=1;continue
            usable.append(x[0])
        if len(usable)<args.min_sample:
            print(f'{group}: SKIP — {len(usable)} usable, {excluded} excluded, need {args.min_sample}');continue
        median=statistics.median(usable)
        if median==0:
            print(f'{group}: SKIP — comparison median is zero');continue
        print(f'{group}: {v[0]:,} views / median {median:,.0f} = {v[0]/median:.2f}x; '
              f'n={len(usable)}, excluded={excluded}, observed={c["observed_date"]}')
    print('Descriptive comparison only; manually verify sources, audience and comparability. Not a prediction or proof of causation.')
    return 0

if __name__=='__main__':sys.exit(main())
