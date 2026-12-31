# Pinelabs Hackathon Launcher

A small React page that presents links to the SettleIQ and DizzyBot applications. It is a launcher only: this repository does not implement either linked application.

> **Status:** This was a team hackathon project that won **2nd prize**. The repository contains only partial launcher/frontend code, not the full application, so it is incomplete and may not work as expected.

## What it does

- Renders a centered welcome screen with SettleIQ and DizzyBot links.
- Opens configured destinations in a new browser tab.
- Uses `#` as the destination when a link variable is unset, so configure the URLs before relying on the buttons to navigate.

## Stack

- React 19
- Vite 8
- Plain CSS

## Requirements

Install a Node.js release supported by Vite 8 and npm. No backend service is used by this page.

## Run locally

```sh
npm ci
npm run dev
```

Vite prints the local development URL. To create and serve a production build:

```sh
npm run build
npm run preview
```

Run the repository's lint command with `npm run lint`.

## Link configuration

Set these Vite environment variables in your local environment or an ignored `.env` file:

| Variable | Purpose |
| --- | --- |
| `VITE_SETTLE_IQ_URL` | Destination for the SettleIQ button |
| `VITE_DIZZY_BOT_URL` | Destination for the DizzyBot button |

For example, use your own destinations (the values below are placeholders):

```dotenv
VITE_SETTLE_IQ_URL=https://example.com/settleiq
VITE_DIZZY_BOT_URL=https://example.com/dizzybot
```

Vite exposes variables prefixed with `VITE_` to browser code. Do not put private credentials in these values.

## Project layout

```text
src/App.jsx       Launcher markup and link configuration
src/App.css       Launcher styling
src/main.jsx      React entry point
public/           Static public assets
```

There is no test script or test suite configured in `package.json`.
