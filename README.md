# WanderLog

WanderLog is a React + Vite travel dashboard for exploring countries, saving favorites, and tracking visited destinations.

## Overview

The app includes:

- Login and registration pages with local auth persistence
- Protected routes for authenticated users
- Country browsing powered by the REST Countries API
- Search, sort, and region filtering on the Explore page
- Country detail view with population, currency, capital, and language information
- Local bucket list and visited list storage via `localStorage`

## Key Features

- **Authentication**: Login with default credentials or register a new account.
- **Country Exploration**: Browse all countries, search by name, filter by region, and sort by name or population.
- **Detail View**: View a countrys flag and key details.
- **Bucket List**: Save countries you want to visit.
- **Visited Countries**: Mark countries as visited and manage them in a separate list.

## Default Credentials

Use the built-in default account for quick access:

- Email: `eve.holt@reqres.in`
- Password: `cityslicka`

## Tech Stack

- React 19
- Vite
- React Router DOM
- ESLint
- REST Countries API

## Installation

From the `myapp` folder:

```bash
cd myapp
npm install
```

## Running the App

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal to access the app.

## Build & Preview

Build the production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Linting

Run ESLint on the project:

```bash
npm run lint
```

## Project Structure

- `src/App.jsx` — main router setup
- `src/pages/Login.jsx` — login page
- `src/pages/Register.jsx` — registration page
- `src/pages/Explore.jsx` — country browsing page
- `src/pages/CountryDetail.jsx` — detailed country view
- `src/pages/BucketList.jsx` — saved bucket list
- `src/pages/Visited.jsx` — visited countries list
- `src/components/Navbar.jsx` — navigation bar
- `src/routes/ProtectedRoute.jsx` — route protection for authenticated pages
- `src/index.css` — global styling

## Notes

- Authentication and saved lists are stored in `localStorage`.
- Country data is fetched from `https://restcountries.com/v3.1/`.
- The app is designed for local development and demo use.

## License

This project is provided as-is without a license.
