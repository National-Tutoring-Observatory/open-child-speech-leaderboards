# Open Child Speech Leaderboards at Cornell University

A lightweight, multi-page project website for Cornell University's work on automated speech recognition in educational contexts.

## Pages

- `index.html` — project overview and research approach
- `team.html` — investigator and collaborator profiles
- `resources.html` — resources for child speech research and practice
- `partner.html` — collaboration opportunities for data, technology, and educational outcomes
- `contact.html` — project, research, and program contact routes

The site uses static HTML, Tailwind CSS from its CDN, and a small shared JavaScript file for theme and mobile-navigation behavior. No build step or package installation is required.

## Local preview

```bash
cd /Users/sd2353/Documents/open-educational-asr-leaderboard
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Deployment

The included GitHub Actions workflow deploys the repository as a static GitHub Pages site whenever changes are pushed to `main`.

## License

The source code is available under the MIT License. See `LICENSE`.
