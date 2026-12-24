# Coin

A cryptocurrency market tracker built with React 19, TypeScript, Vite, Tailwind CSS v4, and Chart.js, powered by the [CoinGecko API](https://www.coingecko.com/en/api).

## Features

- **Market Overview (Top 250 Coins):** Displays coin rank, price, 24h trading volume, 24h price change, and market capitalization.
- **Search, Sort & Pagination:** Filter by coin name or symbol, sort by market cap, price, 24h volume, or 24h change, and browse 12 coins per page with state synced to URL query parameters (`?q=`, `?sort=`, `?page=`).
- **Coin Details Page (`/coin/:id`):** Shows detailed market statistics (24h high/low, 7d/30d/1y performance, market cap, volume, all-time high, circulating & max supply, genesis date, official website) and an expandable description.
- **Interactive Price Chart:** Line chart with selectable timeframes (`24H`, `7D`, `30D`, `90D`, `1Y`), formatted tooltips, and automatic light/dark theme adaptation.
- **TTL Caching & Error Handling:** In-memory request caching (`60s` TTL via `useSyncExternalStore`), `AbortController` cleanup, and dedicated handling for `404` and CoinGecko `429` rate-limit responses.
- **Responsive & Accessible UI:** Automatic light/dark mode (`prefers-color-scheme`), keyboard `focus-visible` styles, semantic headings, and dynamic document titles.

## Tech Stack

- **Framework:** React 19, TypeScript (`strict` mode), Vite 8
- **Routing:** React Router 7
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Charts:** Chart.js 4 & `react-chartjs-2`
- **Linting:** Oxlint (`oxlint`, `oxlint-tsgolint`)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app

```bash
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run Oxlint across the project |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
src/
├── api/          # CoinGecko API fetch functions
├── assets/       # App logo SVG
├── components/   # Reusable UI, toolbar, pagination, coin cards & details
├── constants/    # Chart period options
├── hooks/        # Cached fetch, URL params, filtering, chart theme colors
├── layouts/      # Main layout and header
├── pages/        # HomePage, CoinDetailsPage, NotFoundPage
├── types/        # TypeScript interfaces for coins, details, and chart points
└── utils/        # Number/date formatters and sorting comparators
```
