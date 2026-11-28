# Character Counter — Text Analyzer (TypeScript)

A real-time text analysis web application migrated from JavaScript to **TypeScript**, built with native ES modules, regular expressions, and responsive CSS with light/dark theme support.

> **Live Demo:** [https://kovtun-alexandr.github.io/uncle-ivan/ts/hw-01/index.html](https://kovtun-alexandr.github.io/uncle-ivan/ts/hw-01/index.html)

---

## Features

- **Real-time character counting** with an option to **exclude spaces**
- **Custom character limit** (default: `300`) with validation and inline error feedback
- **Word & sentence counting** using Unicode-aware regular expressions (`\p{L}`)
- **Approximate reading time** estimation based on 200 words per minute (`0 minutes`, `< 1 minute`, `1 minute`, `N minutes`)
- **Letter density breakdown** sorted by frequency with count, percentage share, progress bars, and a **See more / See less** toggle when more than 4 unique letters are present
- **Light & dark theme switcher**

---

## Tech Stack

- **HTML5** — semantic layout and form controls
- **CSS3** — custom properties, Flexbox/Grid, responsive design, dark/light themes
- **TypeScript** — strict DOM typing, typed event handlers, `Record<string, number>` and tuple types (`[string, number][]`), compiled to native **ES2020** modules for the browser

---

## Project Structure

```text
ts/hw-01/
├── index.html          # Main HTML entry point
├── tsconfig.json       # TypeScript configuration (ts/ -> scripts/)
├── README.md
├── css/
│   ├── reset.css       # CSS reset
│   └── style.css       # Application styles & themes
├── images/             # SVG icons and card backgrounds
├── ts/                 # TypeScript source files
│   ├── main.ts         # Entry point & event listeners
│   ├── theme.ts        # Theme toggle logic
│   └── analyzeText.ts  # Text analysis & DOM rendering
└── scripts/            # Compiled ES module JS output (used by index.html & GitHub Pages)
    ├── main.js
    ├── theme.js
    └── analyzeText.js
```

---

## Getting Started

1. Make sure [Node.js](https://nodejs.org/) and TypeScript (`tsc`) are installed.
2. From the `ts/hw-01` directory, compile TypeScript to `scripts/`:

```bash
tsc
```

3. For active development with automatic recompilation on save:

```bash
tsc --watch
```

4. Serve the project with a local static server (e.g., VS Code Live Server) and open `index.html`.

---

## Author

&copy; 2026 Oleksandr Kovtun
