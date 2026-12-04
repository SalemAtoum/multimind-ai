# MultiMind AI

A browser-based demonstration of a five-agent collaboration workflow. The interface presents a Manager, Research, Writer, Critic, and Final agent as they move through a simulated task pipeline.

## Project status

**Frontend prototype / simulation.** The current application uses predefined mock responses from `mockData.js`. It does not currently call live AI models or a production backend. The `fetchSteps()` helper in `app.js` documents the expected API contract for a future backend integration.

## Features

- Five clearly differentiated agent roles.
- Animated agent discussion and progress timeline.
- Configurable animation speed and visibility of intermediate steps.
- Example prompts and keyword-based mock responses.
- Copy action for the final response.
- Responsive dark interface.
- Intro screen, project landing page, and interactive workspace.

## Project structure

```text
.
├── index.html                 # Intro / splash screen
├── main.html                  # Project landing page
├── workspace.html             # Multi-agent workspace
├── styles.css                 # Shared visual styles
├── script.js                  # Intro-screen interactions
├── agents.js                  # Agent definitions
├── mockData.js                # Local mock response generator
├── app.js                     # Workspace state and orchestration
├── ui.js                      # DOM and animation helpers
├── dashboard-demo.js          # Landing-page demo interactions
├── assets/
│   └── ...                    # Project visual assets
└── docs/
    ├── MultiMind-AI-Poster.pdf
    ├── MultiMind-AI-Project-Summary.pdf
    └── MultiMind-AI-Presentation.pptx
```

Media files are grouped under `assets/`, and the HTML pages reference them using relative paths.

## Run locally

No build step or package installation is required.

### Option 1: Python

```bash
python -m http.server 8000
```

Open <http://localhost:8000> and start from `index.html`.

### Option 2: Node.js

```bash
npx serve .
```

Open the local URL printed by the command and start from `index.html`.

You can also open `index.html` directly in a browser, but a local server is recommended for consistent browser behavior.

## How the demo works

1. Open the landing page and select the workspace entry point.
2. Enter a prompt or choose one of the example prompts.
3. The interface displays the five agent stages in sequence.
4. The final card provides a copy action.

The response content is generated locally by keyword matching and static templates. The typing effects and progress timeline are presentation behavior; they should not be interpreted as evidence of live model execution or hidden model reasoning.

## Connecting a backend

`app.js` includes a `fetchSteps(prompt)` helper that sends:

```http
POST /generate
Content-Type: application/json
```

Request body:

```json
{
  "prompt": "Your task here"
}
```

Expected response:

```json
{
  "steps": [
    { "agent": "manager", "content": "..." },
    { "agent": "research", "content": "..." },
    { "agent": "writer", "content": "..." },
    { "agent": "critic", "content": "..." },
    { "agent": "final", "content": "..." }
  ]
}
```

The current generation flow still calls `getMockSteps(prompt)`. A backend integration requires changing that flow, adding error handling, and implementing the server-side orchestration.

## Known limitations

- No live LLM or agent orchestration is connected.
- The PDF export button is a placeholder and does not currently generate a PDF.
- The final response is based on local mock templates.
- Google Fonts are loaded from Google Fonts, so the chosen fonts require an internet connection; system fallbacks remain available.

## Documentation

Project poster, summary, and presentation files are available in [`docs/`](docs/).

## License

This project is distributed under the MIT License. See [`LICENSE`](LICENSE).
