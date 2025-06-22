# Web-dev-tha

A full-stack recipe application with:

- **Frontend**: React with React Router
- **Backend**: Node.js with Express and PostgreSQL
- **Database**: PostgreSQL (Dockerized with persistent data and initialization)

---

## 📁 Project Structure

```
project-root/
├── recipe-app/          # React frontend
├── recipe-api/          # Node.js backend
├── init.sql             # SQL script to initialize the database
├── docker-compose.yml   # Docker setup for Postgres
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔧 Prerequisites

- [Docker](https://www.docker.com/)
- [Node.js](https://nodejs.org/) & npm

---

### 🚀 Step 1: Clone the Repository

```bash
git clone https://gitlab.informatik.hs-augsburg.de/osal7613/web-dev-tha.git
cd web-dev-tha
```

---

### 🐘 Step 2: Start PostgreSQL with Docker

```bash
docker-compose up
```

This will:

- Start a PostgreSQL container
- Create the `recipes` database
- Run `init.sql` to create and populate the `recipes` table
- Persist data via volume even after container shutdown

---

### 🖥️ Step 3: Backend Setup (Express API)

```bash
cd recipe-api
npm install
```

Create a `.env` file in `recipe-api/` with the following:

```env
DB_USER=postgres
DB_HOST=db
DB_NAME=recipes
DB_PASSWORD=123456789
DB_PORT=5432
```

Start the backend:

```bash
node index.js
```

The backend will run on: `http://localhost:5000`

---

### 🌐 Step 4: Frontend Setup (React)

```bash
cd recipe-app
npm install
npm start
```

The frontend will run on: `http://localhost:3000`

---

## 🗃️ SQL Initialization (`init.sql`)

This file is automatically executed when the Postgres container starts:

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

---

## 🧪 Development Notes

- Ensure Docker is running and `docker-compose up` has started the database
- To manually connect to Postgres:
  ```bash
  psql -U postgres -h localhost -d recipes
  ```

---

## 🧠 Features

- React frontend for viewing recipes
- Express backend for managing API endpoints
- PostgreSQL database with persistent storage and preloaded data
- Environment variables for easy config
- Dockerized DB setup

---

#to insert tables

docker exec -i web-dev-tha-db-1 psql -U postgres -d recipes < init.sql


# 1. Remove the local PostgreSQL data directory
rm -rf ./recipe-api/postgres_data

# 2. Stop and remove all running containers, including volumes
docker compose down --volumes

# 3. Rebuild and start the containers (this will re-run init.sql)
docker compose up --build