const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const pool = require('./db');
const basicAuth = require('express-basic-auth')

const app = express();
const PORT = 9000;

const adminAuth = basicAuth({
    users: { 'admin': 'supersecretpassword' }, //  change to something secure
    challenge: true, // shows browser login prompt if used directly
    unauthorizedResponse: 'Unauthorized',
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve static files

// Setup multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});
const upload = multer({ storage });

// GET all recipes
app.get('/api/recipes', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM recipes');
        // Map recipe_id to id
        const recipes = result.rows.map((r) => ({
            id: r.recipe_id,
            title: r.title,
            description: r.description,
            image: r.image_path,
            servings: r.servings,
            prep_time: r.prep_time,
            cook_time: r.cook_time,
        }));

        res.json(recipes);
    } catch (err) {
        console.error('Fehler beim Abrufen der Rezepte', err);
        res.status(500).json({ message: 'Error fetching recipes' });
    }
});

// GET recipe by ID
app.get('/api/recipes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
           SELECT 
                r.recipe_id,
                r.title,
                r.description,
                r.image_path,
                r.prep_time,
                r.cook_time,

                -- Subquery: ingredients
                (
                    SELECT JSON_AGG(
                        JSONB_BUILD_OBJECT(
                            'name', i.name,
                            'quantity', ri.quantity,
                            'number', ri.ingredient_number
                        )
                        ORDER BY ri.ingredient_number
                    )
                    FROM recipe_ingredients ri
                    JOIN ingredients i ON ri.ingredient_id = i.ingredient_id
                    WHERE ri.recipe_id = r.recipe_id
                ) AS ingredients,

                -- Subquery: instructions
                (
                    SELECT JSON_AGG(
                        JSONB_BUILD_OBJECT(
                            'step', rin.step_number,
                            'text', rin.instruction_text
                        )
                        ORDER BY rin.step_number
                    )
                    FROM recipe_instructions rin
                    WHERE rin.recipe_id = r.recipe_id
                ) AS instructions

            FROM recipes r
            WHERE r.recipe_id = $1;
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Recipe not found' });
        }

        const row = result.rows[0];

        res.json({
            id: row.recipe_id,
            title: row.title,
            description: row.description,
            image: row.image_path,
            ingredients: row.ingredients,
            instructions: row.instructions,
            prep_time: row.prep_time,
            cook_time: row.cook_time
        });

            } catch (err) {
                console.error('Error fetching recipe:', err);
                res.status(500).json({ message: 'Error fetching recipe' });
            }
});
// PUT Update recipe with file upload
app.put('/api/recipes/:id', adminAuth, upload.single('image'), async (req, res) => {
    const { id } = req.params;
    const { title, description, servings } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        const result = await pool.query(
            'UPDATE recipes SET title = $1, description = $2, image = $3, servings = $4 WHERE id = $5 RETURNING *',
            [title, description, imagePath, servings, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Recipe not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error updating recipe:', err);
        res.status(500).json({ message: 'Error updating recipe' });
    }
});
// POST Add recipe with file upload
app.post('/api/recipes', adminAuth, upload.single('image'), async (req, res) => {
    const { title, description, servings } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        const result = await pool.query(
            'INSERT INTO recipes (title, description, servings, image) VALUES ($1, $2, $3, $4) RETURNING *',
            [title, ingredients, instructions, imagePath]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding recipe:', err);
        res.status(500).json({ message: 'Error adding recipe' });
    }
});

const fs = require('fs');

// DELETE recipe by ID
app.delete('/api/recipes/:id',adminAuth, async (req, res) => {
    const { id } = req.params;

    try {
        // Fetch image path before deleting the row
        const result = await pool.query('SELECT image_path FROM recipes WHERE recipe_id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Recipe not found' });
        }

        const imagePath = result.rows[0].image_path;
        
        // Delete the recipe
        await pool.query('DELETE FROM recipes WHERE recipe_id = $1', [id]);

        // Optionally delete image from disk
        if (imagePath) {
            const fullPath = path.join(__dirname, imagePath);
            fs.unlink(fullPath, (err) => {
                if (err) {
                    console.warn('Image delete failed:', err.message);
                }
            });
        }

        res.json({ message: 'Recipe deleted successfully' });
    } catch (err) {
        console.error('Error deleting recipe:', err);
        res.status(500).json({ message: 'Error deleting recipe' });
    }
});




app.post('/api/recipes/:id/duplicate', adminAuth, async (req, res) => {
    const { id } = req.params;

    try {
        const original = await pool.query('SELECT * FROM recipes WHERE recipe_id = $1', [id]);

        if (original.rows.length === 0) {
            return res.status(404).json({ message: 'Original recipe not found' });
        }

        const recipe = original.rows[0];

        const duplicate = await pool.query(
            'INSERT INTO recipes (title, description, servings, image_path) VALUES ($1, $2, $3, $4) RETURNING *',
            [`${recipe.title} (Copy)`, recipe.description, recipe.servings, recipe.image]
        );

        res.status(201).json(duplicate.rows[0]);
    } catch (err) {
        console.error('Error duplicating recipe:', err);
        res.status(500).json({ message: 'Error duplicating recipe' });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});