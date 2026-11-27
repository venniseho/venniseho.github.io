# Vennise Ho · personal website

A compact, responsive academic website in HTML, CSS, and vanilla JavaScript. Cream and mint colours, one system font family, and a persistent light/dark theme. No runtime dependencies, tracking, backend, or API keys.

## Preview locally

Python 3 is the only tool needed. From this directory:

```powershell
python scripts/build.py
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open **http://127.0.0.1:8000**. Stop the server with Ctrl+C. Re-run the build after editing a source file, then refresh the browser. Serve `dist`, which contains only public files.

## Update content

- **Content:** `index.html` contains About, then numbered sections for Research Interests, Current Work, Publications & Preprints, Selected Projects, Outside Research, and Contact. Keep both research directions prominent and descriptions concise. The CV verifies credentials, while the user supplied the personal interests and approved the BWLab report and poster for public access. Copy an existing article to add a publication or project, and keep publication status explicit. Selected project awards appear with the projects; fuller experience and honours stay in the CV.
- **CV:** replace `assets/documents/CV.pdf`. The current file is the supplied CV, unchanged. All CV links point to this one file.
- **Research PDFs:** the two approved originals from `venniseho/resume-documents/BWLab` are stored unchanged under `assets/documents/research/`: `closure-metrics-report.pdf` (research report) and `perceptual-grouping-poster.pdf` (research poster). Both are linked from the Bernhardt-Walther Lab entry. The manuscript is retained privately in `_reference/contour-integration-manuscript.pdf`; its publication entry, links, public asset, and deployment inclusion have been removed while publication is in progress.
- **Portrait:** replace `assets/images/profile.jpg`, retaining natural appearance and the background. Update the image dimensions and alt text in `index.html` if needed. The desktop portrait fills the height of the introduction's text column; the mobile layout uses a small portrait alongside the name. CSS controls the display crop.
- **Colours, fonts, and spacing:** edit the custom properties at the top of `css/styles.css`. Typography uses one system sans-serif family. The latest specified light palette uses background `#FCFAF5`, primary `#B4D7D1`, secondary `#C3DCD0`, and text `#222223`. Dark mode uses background `#131311`, primary `#93C5BD`, secondary `#A9CDBC`, and text `#FCFAF5`. Light-theme small links use a darker mint tone for readable contrast. When changing styles or scripts, increment their `?v=` values in `index.html` so browsers fetch updated files.
- **Links:** use the same small, aria-hidden `link-arrow` span as the existing text links. Top and bottom profile links use the same order: GitHub, LinkedIn, Devpost, CV. The contact email is written out with `[dot]` and `[at]`, while its link still opens an email client.
- **Public assets:** add their paths to `PUBLIC_FILES` in `scripts/build.py` when adding an image, document, or page. Otherwise they will not be deployed.
- **Site URL:** canonical and Open Graph URLs currently use `https://venniseho.github.io/`. Update them if using another address. Local CSS, JS, image, and CV links are relative and also work under a repository subpath.

## Private reference material

`_reference/` is private and ignored by Git. It contains private reference PDFs, the manuscript being prepared for publication, and download provenance. The SOP and manuscript are not public assets. The BWLab report and poster remain approved for inclusion; other internal lab materials, application details, or proprietary employer information remain private. Oculi links to the supplied public preprint.

The build script copies an explicit list of ten public files into `dist/`, including the approved research report and poster. It does not copy `_reference/`, the private manuscript, source documentation, testing tools, or this README. `.gitignore` alone does not control what a web server can expose, so the deployment workflow publishes **only `dist`**. Avoid serving the repository root.

## Publish to GitHub Pages

Nothing has been pushed or published by this implementation. The included workflow runs only after the files are pushed to GitHub.

For the exact address **https://venniseho.github.io/**, use a repository named **venniseho.github.io** owned by **venniseho**. The existing `resume-documents` repository would normally serve at `/resume-documents/`; use a new personal-site repository or rename an appropriate existing one through GitHub. Do not carry private document directories into the website repository. If reusing a repository, review its existing tracked files and history before publishing; ignore rules do not remove already committed files.

For a new, empty repository, run these commands **when ready to publish**:

```powershell
git init -b main
git add .gitignore .nojekyll index.html css js assets scripts .github README.md
git status --short
git commit -m "Build personal academic portfolio"
git remote add origin https://github.com/venniseho/venniseho.github.io.git
git push -u origin main
```

These commands assume this folder is not already a Git checkout and the remote repository is empty. For an existing checkout, use its normal branch and remote workflow instead; do not force-push.

On GitHub, open the repository's **Settings → Pages**, and set **Source → GitHub Actions**. In **Actions**, run **Deploy portfolio to GitHub Pages** if needed. Subsequent pushes to `main` rebuild and deploy the public allowlist. The workflow uses the standard checkout, Python setup, Pages artifact, and Pages deployment actions. Their official documentation is linked below.

If the account already has a live `venniseho.github.io` repository, transfer these site files into a review branch of that repository instead of creating a second one. Keep the public-only workflow. Publishing replaces the website at that address.

## Verification

The site works without JavaScript; JavaScript adds theme selection, active navigation, and the copyright year. Theme choice is saved under `vh-theme`, with the operating-system preference as the default. Storage restrictions do not prevent the toggle from working. Keyboard focus states, a skip link, labelled navigation, image alt text, and reduced-motion support are included.

Before publishing an update, rebuild, inspect desktop and mobile layouts, follow the CV and project links, and toggle both themes. Check the final `dist` contents to confirm only intended public assets are present.

The compact revision was inspected in Microsoft Edge at 320, 360, 390, 640, 768, 1024, and 1440 pixels wide. Browser checks passed for image and CV loading, internal anchors, horizontal overflow, theme persistence, system theme changes, blocked local storage, keyboard access to the skip link, reduced motion, and operation without JavaScript. Private reference paths returned 404. Axe automated WCAG A/AA checks reported no violations in light and dark themes at desktop and mobile sizes; this does not replace a full accessibility audit.

## Deployment references

- [GitHub Pages with a custom workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub Pages site types and repository names](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Official Pages starter workflow](https://github.com/actions/starter-workflows/blob/main/pages/static.yml)
