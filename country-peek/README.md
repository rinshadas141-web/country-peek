# CountryPeek

CountryPeek is a responsive React application for exploring country information from the Rest Countries API. It supports live search, region filtering, sorting, country details, theme toggling, and favourites persistence.

## Live Demo

- Live URL: https://rinshadas141-web.github.io/country-peek/

## Features

- Search countries by name with debounced network requests
- Filter results by region when available
- Sort by country name or population
- View country detail pages and handle missing optional fields
- Save favourite countries and persist them in local storage
- Dark/light theme toggle with saved preference
- Mobile-friendly responsive layout and keyboard-accessible controls

## Tech Stack

- React 19
- Vite
- React Router DOM
- CSS for responsive and accessible UI

## Getting Started

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Deployment

This app is configured to deploy to GitHub Pages using the repository path `/country-peek/`. The Vite base path has been updated so the site functions correctly at a subdirectory URL.

## Accessibility and edge-case handling

- All interactive elements are keyboard accessible.
- Buttons and inputs include accessible labels and focus styles.
- Search input trims whitespace before requesting data.
- Country detail pages gracefully handle missing optional data.
- Empty states are shown when no favourites or no search results are available.

## Client-side routing note

React Router handles navigation inside the running app on the client. When a user visits a direct URL such as `/country-peek/country/IND`, the web server receives the request first. On static hosting, the server may return a 404 if it does not redirect unknown routes to `index.html`.

This is why single-page application redirect handling or server configuration is necessary for React Router apps on static hosts.
