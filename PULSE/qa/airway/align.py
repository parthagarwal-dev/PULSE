"""Align real RNA-seq read counts to a sample sheet by exact run ID. Python 3.9+."""
from pathlib import Path
import csv, json

def align(matrix, sheet):
    with Path(matrix).open(encoding='utf-8', newline='') as f:
        header,*rows = csv.reader(f,delimiter='\t')
    runs=header[1:]
    if not runs or not rows or not all(runs) or len(runs)!=len(set(runs)):
        raise ValueError('Need distinct run IDs and at least one feature')
    with Path(sheet).open(encoding='utf-8',newline='') as f:
        samples=list(csv.DictReader(f,delimiter='\t'))
    by_id={s['run']:s for s in samples}
    if len(samples)!=len(by_id) or set(by_id)!=set(runs):
        raise ValueError('The matrix and sample sheet must have the same unique run IDs')
    if any(len(r)!=len(header) or not r[0] for r in rows) or len(set(r[0] for r in rows))!=len(rows):
        raise ValueError('Each feature requires one complete row')
    for row in rows:
        for run,raw in zip(runs,row[1:]):
            if not raw.isdecimal():
                raise ValueError('Expected a nonnegative integer read count')
            yield {**by_id[run],'gene':row[0],'reads':int(raw)}

if __name__=='__main__':
    folder=Path(__file__).parent
    print(json.dumps(list(align(folder/'counts.tsv',folder/'samples.tsv')),indent=2))
