# 🍽️ Web-dev-tha — Full-Stack Recipe App

A full-stack recipe management application where users can add, view, and manage recipes. Built using:

- **Frontend**: React with React Router
- **Backend**: Node.js with Express
- **Database**: PostgreSQL (Dockerized with persistent data and initialization)

---

## 📁 Project Structure

```
web-dev-tha/
├── recipe-app/            # React frontend
├── recipe-api/            # Node.js backend (Express + DB)
│   ├── .env               # Backend DB credentials
│   └── postgres_data/     # Docker volume mount for Postgres
├── init.sql               # DB initialization script
├── dump_all.sql           # Full DB export (for submission)
├── docker-compose.yml     # Docker setup for PostgreSQL
└── README.md              # This file
```

---

## ⚙️ Getting Started

### 🔧 Prerequisites

- [Node.js](https://nodejs.org/) & npm
- [Docker & Docker Compose](https://www.docker.com/)

---

### 🐘 Step 1: Start PostgreSQL via Docker

From the project root:

```bash
docker-compose up
```

> This will:
> - Start a PostgreSQL container on port `5434`
> - Automatically run `init.sql` to create and populate the `recipes` table
> - Persist your DB data via a Docker volume

---

### 🖥️ Step 2: Backend Setup (Node.js + Express)

```bash
cd recipe-api
npm install
```

Create a `.env` file inside `recipe-api/`:

```env
DB_USER=postgres
DB_HOST=db
DB_NAME=recipes
DB_PASSWORD=123456789
DB_PORT=5432
JWT_SECRET=secretjwt
```

Then start the backend:

```bash
node index.js
```

Backend runs at: `http://localhost:5000`

---

### 🌐 Step 3: Frontend Setup (React)

```bash
cd recipe-app
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🗃️ Database Setup

### 📦 Initialization (`init.sql`)

Automatically runs when the Postgres container starts.

```sql
CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL
);

INSERT INTO recipes (title, ingredients, instructions)
VALUES ('Pasta', 'Noodles, Tomato Sauce', 'Boil pasta and add sauce');
```

### 🧾 Full DB Dump (`dump_all.sql`)

To recreate the full DB state (schema + data), run:

```bash
docker exec -it web-dev-tha-db-1 pg_dumpall -U postgres -f /dump_all.sql
docker cp web-dev-tha-db-1:/dump_all.sql ./dump_all.sql
```

Use this file for backup or reproduction.

---

## 🔁 Reset & Rebuild Instructions

If you want to reinitialize everything from scratch:

```bash
# 1. Remove local DB data
rm -rf ./recipe-api/postgres_data

# 2. Shut down all containers and volumes
docker compose down --volumes

# 3. Rebuild and start fresh (this re-runs init.sql)
docker compose up --build
```

To re-insert just the schema manually:

```bash
docker exec -i web-dev-tha-db-1 psql -U postgres -d recipes < init.sql
```

---

## 🧪 Development Notes

- Make sure Docker is running
- Backend expects Postgres on `localhost:5434`
- Environment variables are managed via `.env` files

---

## 🧠 Features

- ✅ Add, view, and manage recipes
- ✅ React UI with routing
- ✅ Node.js + Express REST API
- ✅ PostgreSQL data persistence
- ✅ Dockerized database with automatic setup
- ✅ Full DB export included (`dump_all.sql`)

---

## 📚 References

- [React Docs](https://reactjs.org/)
- [Express.js Docs](https://expressjs.com/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Docker Docs](https://docs.docker.com/)
