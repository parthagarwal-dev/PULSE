<img src="docs/art/scenes/primitives.webp" align="right" width="245" alt="">

# PULSE

**Browse 213 reusable steps and 86 analyses in computational biology.**

PULSE is the research catalog and interactive website for the HEART framework. Follow a research question from a sample sheet to a checked calculation, or find the analyses that depend on a step you plan to change.

[Run locally](#run-locally) · [Publish on GitHub Pages](DEPLOY.md) · [Contribute](CONTRIBUTING.md) · [Data and validation](EVIDENCE.md)

<br clear="right">

## Try the airway example

Open **Workflows → Airway RNA-seq** and select **Run example**. Follow one count through the planner, router, primitive, verifier and output. The browser calculates results from public measurements for eight samples across four cell lines.

1. Select **Primitive** and trace a sample from the count matrix to its metadata.
2. In **Verifier**, try matching by row position after sorting. Four treatment labels change and the verifier blocks the output.
3. Restore matching by run ID. All eight samples line up again. Inspect the paired differences or download the CSV.
4. Switch to **Prepare traits for coexpression** to see the same matching step produce an aligned sample table for another analysis.

The two fixed questions illustrate how HEART routes a request. PULSE runs the sample checks and descriptive calculations locally. The full HEART engine, model inference and cluster jobs run separately.

## Find what to reuse

| In PULSE | What you can do |
| --- | --- |
| **Primitives** | Find a single reusable step, such as matching a count column to a sample ID. |
| **Analyses** | See the inputs and steps that support a research question, such as comparing gene expression. |
| **Reuse map** | Follow 225 documented connections between 165 steps and 60 analyses. Check which analyses to retest after a change. |
| **Workflows** | Run the airway example or prepare a study plan for genomics, epigenomics, transcriptomics, single-cell analysis or multiomics. |
| **What PULSE has tested** | Inspect the RNA sample check and a comparison of single-cell output files. |
| **Contribute** | Prepare a reproducible submission and follow the review in GitHub Issues or a pull request. |

An entry can appear in the catalog before a connection has been documented. An edge on the reuse map describes a relationship. [Read what the evidence supports](EVIDENCE.md) before drawing conclusions about a method.

## Run locally

From the repository root, start a local server.

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [PULSE](http://127.0.0.1:8000/) or go directly to the [airway workflow](http://127.0.0.1:8000/#workflows/airway). Use a current browser. Opening the HTML file directly can prevent data loading. Press **Ctrl+C** in the terminal to stop the server.

GitHub Pages serves the same `docs/` files over HTTPS. The website requires no installation, build step, secret keys or external compute account. See the [deployment guide](DEPLOY.md) for the browser upload path.

## Check a change

Run this command from the repository root with Bash, Node.js 22 or 24, Python 3.10 or later and `unzip` available.

```bash
bash qa/check.sh
```

The checks cover catalog counts, reuse links, source link formatting, study plans, contribution drafts, data integrity, valid calculations, blocked mismatches and CSV exports. [Evidence and scope](EVIDENCE.md) explains how to check a result independently.

## Repository guide

| Location | Purpose |
| --- | --- |
| [docs/index.html](docs/index.html) and [docs/app.js](docs/app.js) | Website entry point, hash routes, search, saved items and navigation |
| [docs/config.js](docs/config.js) | Optional public GitHub and Discord links |
| [Catalog](docs/catalog.js), [primitives](docs/primitives.js) and [locations](docs/locations.js) | Analysis records, reusable steps and HEART file references |
| [docs/airway-run/](docs/airway-run/) | Public tables, browser computation, reference calculation and workflow interface |
| [docs/suggest.js](docs/suggest.js) | Local Markdown drafts and links to GitHub |
| [qa/](qa/) | Reproducibility examples and regression checks |

## Contributions and attribution

Share a working change with public data, an expected result and a failure case. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before posting. Public issues and website changes do not authorize scientific release.

The [airway data and original study](EVIDENCE.md#airway-rna-seq) and [Inter font license](docs/Inter-License.txt) are documented separately. This repository does not assign a new license to third-party materials. This distribution includes no project-wide software license.
