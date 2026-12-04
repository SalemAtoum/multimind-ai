# MultiMind AI

A frontend prototype demonstrating a collaborative multi-agent workflow. The current experience uses mock data and scripted agent responses; it does not yet connect to live AI models or backend services.

## Features
- Multi-agent workflow interface
- Prompt-based task launch experience
- Scripted demonstration of agent collaboration
- Sample dashboard and workspace views

## Run locally
This is a static frontend project. Open `index.html` in a browser, or serve the repository directory with a local static HTTP server.

For example, with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure
- `index.html`, `main.html`, `workspace.html` — application pages
- `styles.css` — interface styling
- `app.js`, `ui.js`, `script.js`, `agents.js`, `dashboard-demo.js`, `mockData.js` — frontend behavior and demo data
- `assets/` — logo, team images, QR code, and audio asset
- `docs/` — project summary, poster, and presentation

## Current limitations
- Agent outputs are simulated with local mock data.
- Authentication screens are demonstrative only; no real account system is configured.
- PDF export and backend integrations are not implemented.

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE).
