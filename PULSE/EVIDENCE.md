# Data and validation

PULSE separates a catalog relationship, a reproducible example and a scientific release decision. Each answers a different question.

## Catalog coverage

The catalog contains **213 primitives** and **86 analyses**. The reuse map shows **225 documented links** connecting **165 primitives** to **60 analyses**. There are 48 further primitives and 26 further analyses in the library without a mapped link. These counts describe the indexed snapshot. They do not measure successful execution or accuracy.

Single-cell has **27 analysis entries** and **14 primitive entries**. The two counts describe different things. Epigenomics overlaps other categories, so summing all filter totals can double-count an entry.

The 843 source references in the snapshot point to 120 distinct paths. Some have line numbers. A referenced file can be a definition, a helper or a check. When the HEART repository is unconfigured, PULSE shows example destinations. A repository owner should verify paths against the target branch before enabling live links.

## Airway RNA-seq

The website includes six gene rows across eight sequencing runs from four human airway smooth muscle cell lines. Each line has a treated and an untreated sample. The [original study](https://doi.org/10.1371/journal.pone.0099625), [Bioconductor airway dataset](https://doi.org/10.18129/B9.bioc.airway) and [published workflow](https://bioconductor.org/help/course-materials/2017/Moffitt/B3_RNASeq_Workflow.html) provide context and source measurements. The subset illustrates a sample identity check and a descriptive calculation.

### What the browser computes

- **Match by run ID.** Reordering the sample sheet preserves all eight matches. With the demonstrated treatment-first sort, a positional join misassigns eight runs and changes four treatment labels. The verifier blocks output in that case.
- **Compare treatment groups.** Divide a gene’s count by its run’s full library total and multiply by one million. Subtract untreated CPM from treated CPM within each cell line. Average the four differences with equal weight. TSPAN6 gives approximately −10.605331 CPM, shown as −10.61 CPM.
- **Prepare traits for coexpression.** Export the eight aligned sample records. This route stops at the trait table. It does not infer a network.

The two guided routes use fixed questions and a shared sample-alignment step. The displayed planner and router illustrate those choices without starting a language model. The five additional study plans provide methods, inputs and checklists. They do not execute the listed analyses.

### Reproduce the calculation

From the repository root, run the Python reference implementation.

```bash
python3 -B docs/airway-run/reference.py
```

To verify a downloaded comparison CSV, give its path as an argument.

```bash
python3 -B docs/airway-run/reference.py "$HOME/Downloads/PULSE-airway-TSPAN6.csv"
```

The script recomputes values using fractions and checks the data hashes and reference values. It accepts at most 1e-9 CPM absolute error for the exported comparison. The browser performs a separate JavaScript calculation. [Files and definitions](docs/airway-run/README.md) describe the columns. This comparison does not test statistical significance or reproduce all findings of the original study.

## Single-cell output comparison

[The comparison ledger](docs/single-cell-comparison.csv) lists 28 paired table hashes across five analyses. The original and shared-code hashes match in all 28 rows. The regression suite checks the saved pairs against the chart. A separate run produced a different checksum for the cell-composition model selection table. Comparing the values across environments remains open. Independently regenerating the hashes requires the original output tables, which are outside this website package. Equal hashes alone cannot demonstrate biological validity.

## Regression checks

Run `bash qa/check.sh` for the website suite. It checks the catalog, source-link construction, study plans, the packaged downloads and the two airway routes. It also tests the GitHub issue draft locally without posting.

A separate, optional integration check requires a compatible, trusted HEART source release containing `RELEASE_MANIFEST.json`. It loads local framework code, checks SP064 and SP068 and exercises the sample join. Use an isolated environment for this check.

```bash
python3 -IB qa/workflow-alignment.py /path/to/trusted/HEART-release
```

These checks leave the framework’s scientific qualification and production authorization unchanged.
