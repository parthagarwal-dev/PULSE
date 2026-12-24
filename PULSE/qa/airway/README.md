# Match RNA-seq counts to sample metadata

Run `python3 align.py` to inspect the joined records. Run `python3 check.py` to compare the original and condition-sorted metadata against the source tables. For the comparison, sort treated runs first, then order each group by run ID. Matching by position gives 0 of 8 correct assignments and changes 4 treatment labels. Matching by run ID gives 8 of 8 correct assignments. This is a comparison of two joining rules on the same published records.

Both scripts use the Python standard library and require no network access.

## What this checks

This reusable Python step joins gene counts to metadata by exact run accession and stops on missing, duplicate or unmatched IDs. The worked case contains one observed gene row and eight runs. All eight run assignments should match in both orders. It tests sample identity only. Counts are raw, with no normalization, significance test or treatment conclusion.

## Sources

Himes et al., PLOS ONE (2014), https://doi.org/10.1371/journal.pone.0099625
Bioconductor airway, https://doi.org/10.18129/B9.bioc.airway
The four cell lines contribute paired untreated and dexamethasone samples in the airway subset. The dex column uses trt for treated and untrt for untreated.

* Sample metadata from https://bioconductor.org/packages/release/data/experiment/vignettes/airway/inst/doc/airway.html
* The ENSG00000000003 count row from https://bioconductor.org/packages/release/bioc/vignettes/SummarizedExperiment/inst/doc/SummarizedExperiment.html

## Proposed integration

Use alongside HEART's sample alignment check before differential expression (SP064). Inputs are a tab-separated nonnegative count matrix with a gene ID column and a sample sheet with a run column. Output is one record per feature and run in matrix order. The caller must stop on an alignment error and request corrected IDs. Test the full analysis and other affected routes independently before integration. This standalone contribution example grants no release permission.
