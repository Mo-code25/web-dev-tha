require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require("cookie-parser")
const multer = require('multer');
const path = require('path');
const pool = require('./db');
const fs = require('fs');
const authenticateJWT = require('./auth');
const jwt = require("jsonwebtoken");
const { scrypt, timingSafeEqual } = require("crypto");
const { promisify } = require("util");

const scryptAsync = promisify(scrypt);

const app = express();
const PORT = 9000;

app.use(cors({
  origin: "http://localhost:3000",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser())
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

app.get("/api/protected/", authenticateJWT, async (req, res) => {
    res.status(200).json({ message: "Logged in.", userId: req.user.userId });
});

// LOGIN
app.post("/api/protected/login", async (req, res) => {
    if (!req.body || !req.body.username || !req.body.password) {
        return res.status(400).json({ message: "Invalid login credentials." });
    }
    const { username, password } = req.body;

    try {
        const results = await pool.query("SELECT * FROM users WHERE username = $1 LIMIT 1", [username]);
        const user = results.rows[0]
        if (!user) {
            return res.status(401).json({ message: "Invalid login credentials." });
        }
        const [salt, key] = user.passwordhash.split(":");
        const hashedBuffer = (await scryptAsync(password, salt, 64));
        const keyBuffer = Buffer.from(key, "hex");
        const validPassword = timingSafeEqual(hashedBuffer, keyBuffer);

        if (!validPassword) {
            return res.status(401).json({ message: "Invalid login credentials." });
        }

        const token = jwt.sign(
            { userId: user.user_id },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );

        if (!token) {
            return res.status(401).json({ message: "Invalid login credentials." });
        }

        res.cookie("auth_token", token, {
            httpOnly: true,
            secure: false,
            maxAge: 2592000000,
            sameSite: "lax",
        });

        res.status(200).json({ message: "Login successful.", userId: user.user_id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Login failed." });
    }
});

// LOGOUT 
app.post("/api/protected/logout", async (req, res) => {
    // Cookie löschen
    res.clearCookie("auth_token", {
        httpOnly: true,
        secure: false, 
        sameSite: "lax"
    });

    res.status(200).json({ message: "Logout successful." });
});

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
            allergies: r.allergies,
            diet: r.diet,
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
app.put('/api/protected/recipes/:id', authenticateJWT, upload.single('image'), async (req, res) => {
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
app.post('/api/protected/recipes', authenticateJWT, upload.single('image'), async (req, res) => {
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


// DELETE recipe by ID
app.delete('/api/recipes/:id', async (req, res) => {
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




app.post('/api/recipes/:id/duplicate', async (req, res) => {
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