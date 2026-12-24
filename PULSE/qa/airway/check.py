"""Independent comparison by (gene, run). Only observed records from the published subset are used."""
from pathlib import Path
from tempfile import TemporaryDirectory
import csv
from align import align
from itertools import groupby

if not __debug__:
    raise SystemExit("Run python3 check.py with assertions enabled.")

folder=Path(__file__).resolve().parent
matrix=folder/'counts.tsv'
sheet=folder/'samples.tsv'
with sheet.open() as f:
    people=list(csv.DictReader(f,delimiter='\t'))
with matrix.open() as f:
    counts=next(csv.DictReader(f,delimiter='\t'))
gene=counts.pop('gene')
assert len(counts)==len(people)==8 and len(set(p['cell_line'] for p in people))==4
expected=sorted((r['run'],r['cell_line'],r['accession'],r['dex'],gene,int(counts[r['run']])) for r in people)
def check(sheet_path):
    records=list(align(matrix,sheet_path))
    assert [r['run'] for r in records]==list(counts)
    assert sorted((r['run'],r['cell_line'],r['accession'],r['dex'],r['gene'],r['reads']) for r in records)==expected
    return records

def run(heart=None):
    baseline=check(sheet)
    for _,pair in groupby(sorted(people,key=lambda r:r['cell_line']),lambda r:r['cell_line']):
        assert sorted(r['dex'] for r in pair)==['trt','untrt']
    with TemporaryDirectory() as td:
        sorted_sheet=Path(td)/'by_condition.tsv'
        with sorted_sheet.open('w',newline='') as f:
            w=csv.DictWriter(f,fieldnames=list(people[0]),delimiter='\t')
            w.writeheader()
            reordered=sorted(people,key=lambda r:(r['dex'],r['run']))
            w.writerows(reordered)
        original={r['run']:r for r in people}
        same=sum(a==b['run'] for a,b in zip(counts,reordered))
        changed=sum(original[a]['dex']!=b['dex'] for a,b in zip(counts,reordered))
        assert (same,changed)==(0,4)
        print(f'By position after sorting: {same} of 8 run IDs match. {changed} treatment labels change.')
        assert check(sorted_sheet)==baseline
        if heart:
            for src in (sheet,sorted_sheet):
                result=heart.validate_sample_alignment(matrix_path=matrix,metadata_path=src,sample_column='run')
                assert result['status']=='EXACT_ONE_TO_ONE_ALIGNMENT'
                assert [(p['matrix_sample'],p['metadata_sample']) for p in result['matrix_to_metadata_mapping']]==[(k,k) for k in counts]
    return baseline
if __name__=='__main__':
    records=run()
    print('By run ID after sorting: 8 of 8 run IDs match. 0 treatment labels change.')
    print('PASS. All 8 sample assignments agree in both orders.')
