"""Recompute the PULSE airway comparison with exact rational arithmetic. Python 3.8+."""
import csv
import hashlib
import json
import math
import sys
from fractions import Fraction
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PINS = {
    "counts.tsv": "96094cc72e016d0faa0e9d2c789e23246b35e2eadffec8523a491557d0eb9603",
    "libraries.tsv": "3ab3a5c139113d970a1ed0f83ff68546002c403412779ff68304a327089305c3",
    "samples.tsv": "1faa344e7af9b2bcdf52725ffca3c43d92f01415f20d17d645532e1aad5dde68",
}


def require(ok, error):
    if not ok:
        raise ValueError(error)


def table(name):
    path = ROOT / name
    require(hashlib.sha256(path.read_bytes()).hexdigest() == PINS[name], name + " changed")
    with path.open(encoding="utf8", newline="") as fp:
        return list(csv.DictReader(fp, delimiter="\t"))


def calculate():
    matrix = table("counts.tsv")
    samples = table("samples.tsv")
    libraries = table("libraries.tsv")
    sizes = {row["run"]: int(row["library_total"]) for row in libraries}
    require(len(matrix) == len({row["gene"] for row in matrix}) == 6, "Expected six genes")
    require(len(samples) == len(libraries) == len(sizes) == 8, "Expected eight runs")
    require(set(sizes) == {s["run"] for s in samples}, "Mismatched run identifiers")
    require(len({s["accession"] for s in samples}) == 8, "Repeated sample")
    lines = sorted({s["cell_line"] for s in samples})
    require(len(lines) == 4, "Expected four pairs")
    reference = {"files": PINS, "genes": {}}
    for feature in matrix:
        require(set(feature) == set(sizes) | {"gene", "symbol"}, "Unexpected count columns")
        pairs, diffs = {}, []
        for cell in lines:
            subset = [s for s in samples if s["cell_line"] == cell]
            require(sorted(s["dex"] for s in subset) == ["trt", "untrt"], "Invalid pair")
            pair, values = {}, {}
            for s in subset:
                run = s["run"]
                count = int(feature[run])
                require(0 <= count <= sizes[run] and sizes[run] > 0, "Invalid counts")
                cpm = Fraction(10**6 * count, sizes[run])
                values[s["dex"]] = cpm
                pair[s["dex"]] = dict(run=run, accession=s["accession"], reads=count,
                                      total=sizes[run], cpm=float(cpm))
            delta = values["trt"] - values["untrt"]
            diffs.append(delta)
            pairs[cell] = dict(pair, delta=float(delta))
        reference["genes"][feature["gene"]] = dict(
            symbol=feature["symbol"], pairs=pairs, mean=float(sum(diffs)/len(diffs)))
    return reference


def verify_csv(path, ref):
    with Path(path).open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    require(len(rows) == 4 and len({r["gene"] for r in rows}) == 1, "Expected one gene and four pairs")
    gene = ref["genes"][rows[0]["gene"]]
    require({r["cell_line"] for r in rows} == set(gene["pairs"]), "Missing or duplicate cell line")
    for row in rows:
        p = gene["pairs"][row["cell_line"]]
        require(row["symbol"] == gene["symbol"], "Wrong gene label")
        for label in ("trt", "untrt"):
            for key in ("run", "accession", "reads", "total"):
                require(row[label+"_"+key] == str(p[label][key]), "Mismatch in "+label+" "+key)
        for key, expected in [("trt_cpm", p["trt"]["cpm"]), ("untrt_cpm", p["untrt"]["cpm"]),
                              ("difference_cpm", p["delta"]), ("mean_difference_cpm", gene["mean"])]:
            require(math.isclose(float(row[key]), expected, rel_tol=0, abs_tol=1e-9), "Mismatch in "+key)
    print("PASS. Four pairs and the mean match the independent calculation.")


if __name__ == "__main__":
    result = calculate()
    if sys.argv[1:] == ["--generate"]:
        (ROOT / "reference.json").write_bytes((json.dumps(result, sort_keys=True, indent=2)+"\n").encode())
    elif len(sys.argv) <= 2:
        require(result == json.loads((ROOT / "reference.json").read_text()), "Reference mismatch")
        print("PASS. All six genes match the reference. Treated minus untreated, mean CPM")
        for gene, record in result["genes"].items():
            print(gene, record["symbol"], round(record["mean"], 6))
        if len(sys.argv) == 2:
            verify_csv(sys.argv[1], result)
    else:
        raise SystemExit("Usage: python3 reference.py [PULSE-result.csv]")
