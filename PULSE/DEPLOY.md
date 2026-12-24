# Publish PULSE on GitHub Pages

The website is already built. Use a new repository and publish its `docs/` folder. Keep `qa/` and the project guides at the repository root.

## 1. Extract the download

Double-click `PULSE-GitHub.zip` in Finder. Open the resulting `PULSE` folder. You should see `README.md`, `DEPLOY.md`, `docs`, `qa` and the other guides side by side.

**Keep the two smaller ZIPs inside `docs/` intact.** Visitors download them from the website.

## 2. Create the repository

Open [github.com/new](https://github.com/new). Choose the owner and name the repository `PULSE`. Leave the README, license and gitignore initialization options off. The download contains a README.

Choose **Public** for the usual GitHub Free setup only if the project is ready to share. Public repositories expose every committed file, including tests and source paths. GitHub Pages can be publicly accessible even with a private repository. Review [SECURITY.md](SECURITY.md) first. To keep the project local, use the [local server instructions](README.md#run-locally) instead.

Suggested repository description

> PULSE connects reusable computational biology steps to research analyses, with a reuse map and a reproducible RNA-seq example built on HEART.

## 3. Upload once

1. In the empty repository, select **uploading an existing file**. In an initialized repository, use **Add file → Upload files**.
2. In Finder, open the extracted `PULSE` folder. Press **Command+A** and drag its **contents**, including `docs` and `qa`, to the upload page. The outer download ZIP and wrapper folder stay on your Mac.
3. Check that **`docs/index.html`** appears in the upload. If the path starts with `PULSE/docs/`, remove the upload selection and drag the contents from one level deeper.
4. Enter a commit message such as `Add PULSE website and reproducibility checks`. Commit to `main`, or use your repository’s default branch.

The package fits in one browser upload. Finder may hide optional Git configuration files. The website works without them. For a byte-for-byte Git import that includes the hidden files, use the optional terminal instructions below.

## 4. Turn on Pages

Open the repository’s **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**. Choose the branch containing the upload, normally **main**, and the folder **/docs**. Select **Save**.

Wait for the deployment to finish under **Actions**, then use **Visit site** in Pages settings. For an ordinary project repository named `PULSE` the address is `https://YOUR-ACCOUNT.github.io/PULSE/`. Use the URL GitHub displays, including the repository name and capitalization. You can add it as the **Website** in your repository’s **About** section.

## 5. Check the live site

- Open **Primitives**. The heading should report 213 steps and 86 analyses.
- Open **Reuse map** and select an analysis to inspect its linked steps.
- Under **Workflows**, run the airway example for TSPAN6. The mean paired difference should display as −10.61 CPM. Confirm that the CSV link appears.
- Open **Contribute**. Prepare a draft with public information and check the GitHub destination. Only create an issue when you want to submit. Keep **Issues** enabled in the repository for this feature.

## Optional links

You can deploy with [docs/config.js](docs/config.js) unchanged. Its values are public.

| Setting | Default behavior | When to edit |
| --- | --- | --- |
| `siteRepo` | Infers the website repository from `owner.github.io/project/`. On localhost, offers Markdown export. | For a custom domain or a different review destination, use the full `https://github.com/OWNER/REPO` URL. |
| `heartRepo` | Shows indexed HEART paths and labeled GitHub previews. | Supply the HEART repository URL only when its default branch contains those paths. The website repository alone has no HEART implementation tree. |
| `discordInvite` | Opens the invitation notice. | Add a public `https://discord.gg/INVITE` or `https://discord.com/invite/INVITE` link. |

The Pages version prepares issues and pull-request text. GitHub stores the review conversation. It has no private file inbox, upload service, or automatic integration with the HEART compute environment. Never place a personal access token in the configuration.

## Optional terminal upload

Use this **instead of** the browser upload for a fresh, empty GitHub repository. Open Terminal inside the extracted PULSE folder. Replace `YOUR-ACCOUNT` with your GitHub username or organization. Git may ask you to authenticate.

```bash
git init -b main
git add .
git status --short
```

Check the file list. When it contains only the intended website, guides and tests, continue.

```bash
git commit -m "Add PULSE catalog, interactive workflows and validation checks"
git remote add origin https://github.com/YOUR-ACCOUNT/PULSE.git
git push -u origin main
```

Enable Pages as described in step 4. For future updates, commit changes to the selected branch and check the deployment. When replacing files through the GitHub interface, delete obsolete files separately.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Pages returns 404 | Confirm that `docs/index.html` exists on the selected branch, the folder is `/docs`, and the latest Pages deployment succeeded. |
| The home page loads without styling | Check that all nested folders were uploaded and keep the relative file names and letter case intact. |
| Airway data fail verification | Use HTTPS or localhost. Restore the original data and reference files together. Keep the original line endings. |
| Contribute only offers a Markdown draft | Check `siteRepo` for a custom domain. On local previews this is expected. |
| A source link displays an example | Connect the separate HEART repository in `heartRepo` when available. |

[GitHub file upload guide](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
