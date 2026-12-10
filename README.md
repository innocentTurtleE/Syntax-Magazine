# SYNTAX Magazine

**An interactive digital technology magazine exploring 3-tier web architecture, HTTP and APIs, and modern web security.**

**Live Website:** https://2nd-prog-projects.giize.com/

SYNTAX is an educational magazine website created for a school programming project. It presents technical articles through an editorial-style homepage and serves as the presentation layer of a larger three-tier web application.

## Project Overview

The project demonstrates how a browser-based interface can present structured content without directly accessing a database. The frontend is built with plain HTML, CSS, and JavaScript. Article data is currently loaded from a local JSON file, keeping the presentation code separate from the content source while the backend API is developed.

The intended three-tier architecture is:

| Tier | Responsibility | Technology |
|---|---|---|
| Presentation | Displays the magazine, article cards, search, and category filters | HTML, CSS, JavaScript |
| Application | Handles API requests, validation, and publishing logic | Node.js, Express |
| Data | Stores articles, authors, categories, and article paragraphs | PostgreSQL (Neon) |

The frontend and backend are maintained as separate projects. This repository contains the presentation layer; the backend is developed separately and will provide the API when integration is completed.

## Current Features

- Editorial-style homepage with featured articles.
- Separate homepage sections for **Featured**, **Explore Topics**, and **Editors' Choice**.
- Category filtering:
  - Web Apps / 3-Tier Architecture
  - HTTP & APIs
  - Security
- Live search across article titles, excerpts, and author names.
- Article cards populated dynamically from JSON data.
- Responsive layouts for desktop, tablet, and mobile screens.
- Adaptive header styling when scrolling over the dark Editors' Choice section.

## Technology Stack

- **HTML5** — page structure.
- **CSS3** — layout, responsive styling, design tokens, and reusable components.
- **Vanilla JavaScript (ES modules)** — article loading, rendering, search, and filtering.
- **JSON** — current local article data source.
- **GitHub Pages / custom domain** — static website hosting.

No frontend framework, bundler, or package installation is required.

## Team

**Team SYNTAX**

- **Adham** — Frontend and UI/UX.
- **Yassien** — Backend and database.
- **Hamza**
- **Eyad**
- **Mousa**
- **Mariam**

## Project Status

The homepage and its local JSON-driven article listing are implemented and deployed. Backend database initialization and the core article-reading API have been verified separately.

Connecting the deployed frontend to the backend, completing the article-reading and publishing pages, and testing the full publishing workflow remain part of the ongoing work.

---

*© 2026 SYNTAX Magazine.*
