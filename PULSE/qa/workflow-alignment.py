"""Check catalog intent, handoff, primitive binding and actual sample matching against a local HEART release."""
import csv
import hashlib
import importlib.util
import json
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

root = Path(sys.argv[1])
data = Path(__file__).resolve().parents[1]/'docs'/'airway-run'
manifest = json.loads((root/'RELEASE_MANIFEST.json').read_text())['files']

def checked(path):
    file = root/path
    assert hashlib.sha256(file.read_bytes()).hexdigest() == manifest[path], path
    return file

def config(path):
    return json.loads(checked('config/'+path+'.json').read_text())

profiles = config('planner/operation_catalog')['profiles']
handoffs = config('execution/qualification_handoffs')['operations']
bindings = config('primitives/tool_registry')['route_primitive_bindings']
for profile, op, route in (
    ('SP064', 'bulk_count_differential_expression', 'rna_bulk_counts_de'),
    ('SP068', 'coexpression_module_trait_analysis', 'rna_coexpression_wgcna'),
):
    assert [p['profile_id'] for p in profiles if p['scientific_operation'] == op and p['canonical_for_operation']] == [profile]
    assert handoffs[op]['route'] == route and handoffs[op]['profile'] == profile
    assert 'transcriptomics.sample_feature_alignment_v1' in bindings[route]['required_tool_primitives']
    print(profile, route, 'requires sample alignment')

path='domains/transcriptomics/bulk/primitive_input_compiler.py'
assert manifest[path]=='a0351f958a968cfd7fef15ad9a6ca9fa9b98cb6f1461fd1c115c223884f249c2'
spec=importlib.util.spec_from_file_location('compiler', checked(path))
compiler=importlib.util.module_from_spec(spec)
spec.loader.exec_module(compiler)

def rows(name):
    with (data/name).open(newline='') as file:
        return list(csv.reader(file,delimiter='\t'))

with TemporaryDirectory() as td:
    folder=Path(td)
    counts=rows('counts.tsv')
    # The HEART header expects one feature ID column. Exclude the display symbol.
    assert counts[0][:2] == ['gene','symbol']
    runs=counts[0][2:]
    matrix=folder/'counts.tsv'
    sheet=folder/'samples.tsv'
    with matrix.open('w',newline='') as f:
        csv.writer(f,delimiter='\t').writerows([r[0],*r[2:]] for r in counts)
    header,*records=rows('samples.tsv')
    def check(entries):
        with sheet.open('w',newline='') as f:
            csv.writer(f,delimiter='\t').writerows([header,*entries])
        return compiler.validate_sample_alignment(matrix_path=matrix,metadata_path=sheet,sample_column='run')
    for order in [records,sorted(records,key=lambda r:(r[header.index('dex')],r[0]))]:
        result=check(order)
        assert result['status']=='EXACT_ONE_TO_ONE_ALIGNMENT'
        assert [(p['matrix_sample'],p['metadata_sample']) for p in result['matrix_to_metadata_mapping']]==[(r,r) for r in runs]
    print('Actual HEART alignment matched eight run IDs in both sample orders.')
    try:
        result=check(records[:-1])
    except ValueError as exc:
        print('Missing run blocked by HEART',exc)
    else:
        assert result['status']!='EXACT_ONE_TO_ONE_ALIGNMENT'
        print('Missing run blocked by HEART',result['status'])
