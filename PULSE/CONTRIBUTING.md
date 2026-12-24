# Contributing to PULSE

Start with one reusable step, one analysis that needs it and one result a reviewer can reproduce. A **primitive** does a specific job, such as matching sample IDs. An **analysis** combines steps to answer a research question. A **workflow** connects those analyses.

## Choose how to contribute

| What you have | Where to start |
| --- | --- |
| A new primitive or a change to an existing one | Open **Contribute** on PULSE. Link your runnable implementation, select an analysis and describe a test on public data. |
| A proposed improvement to this website | Fork this repository, make the change on a branch, run the checks and open a pull request. |
| A broken link, incorrect description or UI bug | Open a GitHub issue with the entry ID, page link, steps to reproduce and expected behavior. |
| A vulnerability or sensitive data concern | Follow [SECURITY.md](SECURITY.md). Keep sensitive details out of public issues. |

### Share a primitive

1. Search the library. If a similar step exists, open it and choose **Contribute**. The form carries over the selected entry. Use **Reuse map** to find analyses worth retesting.
2. Link a public repository, commit or pull request. A fixed commit makes the review reproducible. Include dependencies, an input contract, the code and tests. Link the source data by accession, DOI or stable public URL.
3. Give one command to run and the exact expected result with units or tolerance. Include an example of an input that should stop the run.
4. Choose **Prepare draft**. Read the generated Markdown. Open GitHub, review the issue and select **Create**. For an existing pull request, paste the draft into its description instead. Long drafts can be copied or saved locally.
5. Save the issue or pull request URL and follow the conversation there. Reference the issue in later pull requests. A draft on PULSE has no submission ID until someone posts it on GitHub.

Use only data and code cleared for public sharing. The website does not receive files or run submitted code. HEART implementation changes belong in the relevant framework repository. When access is limited, a public implementation with a reproducible example gives maintainers a starting point.

### A worked contribution

**Step** — Match samples by run ID  
**Analysis** — Differential expression (SP064)  
**Data** — [Bioconductor airway](https://doi.org/10.18129/B9.bioc.airway)  
**Implementation** — [qa/airway/align.py](qa/airway/align.py)

```bash
python3 -B qa/airway/check.py
```

All eight run IDs should stay paired with their source counts after the metadata are sorted by treatment. Joining by position changes four treatment labels. A missing or duplicated run ID must stop the join. The [sample check](qa/airway/README.md) explains the data and limits of this test.

## Review a scientific contribution

A maintainer first inspects the change and its dependencies. Reproduce the submitted calculation in an isolated environment with public inputs. Record the exact revision, data source, commands and observations in the review. A single component test cannot establish full workflow coverage.

| HEART stage | Evidence to request |
| --- | --- |
| Planner | Equivalent questions identify the intended task. Ambiguous wording prompts clarification. |
| Router | Each supported phrasing selects the permitted route. Unsupported requests stop. |
| ToolFace | Input roles, units, identifiers and comparison groups agree with the source records. |
| Executor | The primitive runs on the cited data and passes its input and output checks in affected analyses. |
| Verifier | An independent calculation agrees within the stated tolerance. A known mismatch is detected. |
| Recovery | A missing input or failed check stops safely or leads to a documented retry with the same scientific question. |
| Global gate | A separate decision records whether release is authorized. Preserve any existing hold. |

Mark untested stages as pending. Link evidence for each completed check. Explain exclusions. Only label a change as integrated once the relevant pull request is merged. A documentation-only edit can skip unrelated scientific checks with a short reason.

## Change the website

Run `bash qa/check.sh` from the repository root. [Start the local server](README.md#run-locally), open the affected page, and try it with a keyboard and a narrow window. For any source mapping change, confirm the indexed path and line against the intended HEART revision.

Open a pull request with the [review template](PULL_REQUEST_TEMPLATE.md). Keep the scope focused. Include before and after screenshots for visual changes when useful. Never include tokens, private participant data, cluster credentials or unpublished logs.
