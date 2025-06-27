# 🧑‍🍳 Recipe App

This is a full-stack recipe management application built with **React** and backed by a **PostgreSQL** database. Users can browse, add, and manage recipes with ingredients and instructions. The app also features user authentication, location-based weather integration, and a responsive interface.

## 🚀 Project Setup

This project was bootstrapped with [Create React App](https://create-react-app.dev/).

### 🛠 Prerequisites

- [Node.js](https://nodejs.org/)
- [Docker](https://www.docker.com/)
- PostgreSQL container running (see below)

---

## 📦 Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.

### `npm run build`

Builds the app for production into the `build/` folder.\
Optimized for performance with hashed filenames and minified code.

### `npm test`

Launches the test runner in interactive watch mode.

---

## 🗃 Database

The backend uses **PostgreSQL** and Docker. A full database dump is provided for reproducibility.

### 🔄 Exporting the DB (if needed)

To generate a full dump from your running Docker container:

```bash
docker exec -it <container_id_or_name> pg_dumpall -U postgres > dump_all.sql

/client         # React frontend
/server         # Express backend (if used)
/database       # SQL schemas and dump_all.sql
/public
/src