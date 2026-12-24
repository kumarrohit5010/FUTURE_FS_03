# Cozy Cup

Cozy Cup is a café website with a React frontend and an Express API backed by MongoDB. Visitors can browse the menu, make reservations, and send messages. An admin area provides authenticated management tools for menu items, reservations, and messages.

## Live preview

[View Cozy Cup live](https://coozycups.vercel.app/)

## Project structure

```text
Backend/   Express API, MongoDB models, and menu seed script
frontend/  React single-page application built with Vite
```

## Requirements

- Node.js and npm
- A MongoDB database

## Setup

Install dependencies in both applications:

```sh
cd Backend
npm install

cd ../frontend
npm install
```

Create `Backend/.env` with the backend configuration:

```env
MONGO_URI=mongodb://127.0.0.1:27017/cozy-cup
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_SETUP_KEY=sadhanrohit
CLIENT_URL=http://localhost:5173
PORT=8000
```

`MONGO_URI`, `JWT_SECRET`, and `ADMIN_SETUP_KEY` must be set. `CLIENT_URL` and `PORT` are optional; the defaults are `http://localhost:5173` and `8000`. For multiple allowed frontend origins, set `CLIENT_URL` to a comma-separated list.

Optionally create `frontend/.env` to point the frontend at a different API:

```env
VITE_API_URL=http://localhost:8000/api
```

The frontend defaults to `http://localhost:8000/api` when `VITE_API_URL` is not set.

Do not commit `.env` files or put private credentials in frontend environment variables. Variables prefixed with `VITE_` are included in the client-side application.

## Run locally

Start the backend in one terminal:

```sh
cd Backend
npm run dev
```

Start the frontend in another terminal:

```sh
cd frontend
npm start
```

Vite serves the frontend at `http://localhost:5173`; the API listens at `http://localhost:8000` by default. The API root (`/`) returns a welcome response.

To build the frontend for production or run its linter:

```sh
cd frontend
npm run build
npm run lint
```

To optionally seed the menu database after configuring `Backend/.env`:

```sh
cd Backend
npm run seed:menu
```

## Main API routes

All API routes use the `/api` prefix.

| Resource | Routes |
| --- | --- |
| Authentication | `/auth/setup`, `/auth/login`, `/auth/admin` |
| Menu | `/menu`, `/menu/featured`, `/menu/:id` |
| Reservations | `/reservations`, `/reservations/:id` |
| Messages | `/messages`, `/messages/:id/read` |

Admin management routes require a valid authentication token. Public routes support menu browsing, reservation creation, and message submission.
