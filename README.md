# John Keneth Diola — Personal Portfolio

A responsive, JSON-driven portfolio for a third-year BSIT student.

## Technologies

HTML5, CSS3, vanilla JavaScript, and JSON.

## Features

- Loads portfolio content from `data/portfolio.json` with loading and error feedback.
- Renders education, projects, social links, and skills from JSON arrays.
- Includes responsive navigation, project filters, active section indication, and a back-to-top control.
- Uses relative paths for GitHub Pages repository hosting.

## How it works

`js/script.js` fetches `data/portfolio.json`, checks the response, parses the JSON, then creates the page content with DOM methods. To add a project, add an object to the `projects` array and refresh; the renderer does not need editing. Add project screenshots under `images/`, then set each project's `image` and `imageAlt` values.

## Run locally

Open the project through a local web server so `fetch()` can read the JSON file. For example, run `python3 -m http.server` in this folder, then visit `http://localhost:8000`.

## GitHub Pages

Push the repository to GitHub, then select **Settings → Pages → Deploy from a branch → main → /(root)**.

- Repository: `https://github.com/lemon7h3chick/REPOSITORY-NAME`
- Live site: `https://lemon7h3chick.github.io/REPOSITORY-NAME/`

Replace `REPOSITORY-NAME` with the actual repository name after publishing. Capture desktop and mobile screenshots from the deployed site for submission.
