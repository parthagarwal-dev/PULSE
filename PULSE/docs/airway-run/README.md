# PULSE airway comparison

The first six gene rows in the Bioconductor airway example span eight human airway smooth muscle RNA-seq libraries. Each of four cell lines contributes a dexamethasone-treated and an untreated sample. These are public measurements.

## Repeat the check

Use Python 3.8 or later. No packages or network connection are required.
Run the following command inside the extracted folder.

    python3 reference.py

To check a specific PULSE export, place the downloaded CSV in this folder and use its file name.

    python3 reference.py PULSE-airway-TSPAN6.csv

The verifier checks the three input files against fixed SHA-256 checksums. It then computes exact fractions for each run, each paired difference and the mean. It compares the results with reference.json and optionally checks the downloaded CSV, allowing absolute error of at most 1e-9 CPM. A mismatch raises an error. In the browser, compute.js checks the reference file and all inputs, computes results directly from the tables with floating-point arithmetic and compares the output at every stage before showing it.

## Reading the files

* counts.tsv holds one row per Ensembl gene, in source order. The symbol column provides display labels. FIRRM was formerly called C1orf112.
* samples.tsv links run and sample accessions to a cell line and condition. The values trt and untrt mean treated and untreated.
* libraries.tsv contains full column sums across the original count matrix. Summing the six displayed genes would give the wrong denominator.
* The result CSV has four rows for the selected gene. The trt and untrt columns identify both runs and their measurements. Each CPM value equals one million times the raw gene count divided by that run's full library total. Each difference equals treated CPM minus untreated CPM for the same cell line. The mean weights the four pairs equally and is repeated in each row. All calculations use unrounded values.

This is a descriptive comparison. Library-size scaling alone does not account for all differences in sample composition. No significance test, gene discovery, enrichment, independent biological replication or full HEART qualification is claimed. The website reads only these public tables.

## Sources

* [Himes et al., PLOS ONE, 2014](https://doi.org/10.1371/journal.pone.0099625)
* [Bioconductor airway data](https://doi.org/10.18129/B9.bioc.airway)
* [Bioconductor RNA-seq workflow](https://bioconductor.org/help/course-materials/2017/Moffitt/B3_RNASeq_Workflow.html) shows the counts in head(assay(se)), the full totals in colSums(assay(se)) and the sample sheet in colData(se).
* [Gene identifiers](https://ngdc.cncb.ac.cn/methbank/genes)
