// Express and PostgreSQL setup
const express = require('express');   
const cors = require('cors');       
const pool = require('./db');       

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Get all recipes
app.get('/api/recipes', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM recipes');
        res.json(result.rows);
    } catch (err) {
        console.error('Fehler beim Abrufen der Rezepte',err);
        res.status(500).json({ message: 'Error fetching recipes' });
    }
});

// Get recipe by ID
app.get('/api/recipes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM recipes WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Recipe not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching recipe' });
    }
});

// Add recipe
app.post('/api/recipes', async (req, res) => {
    const { title, description, image } = req.body;

    try {
        const result = await pool.query(
            'INSERT INTO recipes (title, description, image) VALUES ($1, $2, $3) RETURNING *',
            [title, description, image]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: 'Error adding recipe' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
