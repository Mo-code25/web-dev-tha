/* CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL
);

INSERT INTO recipes (title, ingredients, instructions)
VALUES ('Pasta3', 'Noodles, Tomato Sauce', 'Boil pasta and add sauce');
 */



-- DROP existing tables if needed (for re-runs during dev)
DROP TABLE IF EXISTS recipe_instructions;
DROP TABLE IF EXISTS recipe_ingredients;
DROP TABLE IF EXISTS recipes;
DROP TABLE IF EXISTS ingredients;

-- Master ingredient list
CREATE TABLE ingredients (
    ingredient_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

-- Recipes table
CREATE TABLE recipes (
    recipe_id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image_path TEXT, -- e.g. 'uploads/spaghetti.jpg'
    servings INT,
    prep_time INT,  -- in minutes
    cook_time INT   -- in minutes
);

-- Join table: maps ingredients to recipes
CREATE TABLE recipe_ingredients (
    recipe_id INT,
    ingredient_number INT, -- for ordering
    ingredient_id INT,
    quantity VARCHAR(100),
    PRIMARY KEY (recipe_id, ingredient_number),
    FOREIGN KEY (recipe_id) REFERENCES recipes(recipe_id) ON DELETE CASCADE,
    FOREIGN KEY (ingredient_id) REFERENCES ingredients(ingredient_id)
);

-- Instructions for each recipe
CREATE TABLE recipe_instructions (
    recipe_id INT,
    step_number INT,
    instruction_text TEXT NOT NULL,
    PRIMARY KEY (recipe_id, step_number),
    FOREIGN KEY (recipe_id) REFERENCES recipes(recipe_id) ON DELETE CASCADE
);

-- ===== INSERT SAMPLE INGREDIENTS =====
INSERT INTO ingredients (ingredient_id, name) VALUES
(1, 'Spaghetti'),
(2, 'Rinderhackfleisch'),
(3, 'Zwiebel'),
(4, 'Knoblauchzehe'),
(5, 'Tomaten, gehackt'),
(6, 'Olivenöl'),
(7, 'Salz'),
(8, 'Pfeffer'),
(9, 'Hähnchenbrust'),
(10, 'Reis'),
(11, 'Paprika'),
(12, 'Brokkoli'),
(13, 'Eier'),
(14, 'Milch'),
(15, 'Mehl');

-- ===== INSERT RECIPES =====
INSERT INTO recipes (title, description, image_path, servings, prep_time, cook_time) VALUES
('Spaghetti Bolognese', 'Ein italienischer Klassiker.', 'uploads/spaghetti.jpg', 4, 15, 30),
('Chicken Stir Fry', 'Schnelles asiatisches Gericht mit Hähnchen und Gemüse.', 'uploads/stirfry.jpg', 2, 10, 15),
('Pancakes', 'Leckere Frühstückspfannkuchen.', 'uploads/pancakes.jpg', 4, 10, 10),
('Vegetable Curry', 'Würziges vegetarisches Curry.', 'uploads/curry.jpg', 3, 20, 25),
('Fried Rice', 'Gebratener Reis mit Gemüse und Ei.', 'uploads/friedrice.jpg', 2, 10, 15);

-- ===== INSERT RECIPE INGREDIENTS =====
-- Recipe 1: Spaghetti Bolognese
INSERT INTO recipe_ingredients VALUES (1, 1, 1, '200 g'),
(1, 2, 2, '300 g'),
(1, 3, 3, '1 Stück'),
(1, 4, 4, '2 Stück'),
(1, 5, 5, '400 g'),
(1, 6, 6, '2 EL'),
(1, 7, 7, 'nach Geschmack'),
(1, 8, 8, 'nach Geschmack');

-- Recipe 2: Chicken Stir Fry
INSERT INTO recipe_ingredients VALUES (2, 1, 9, '200 g'),
(2, 2, 11, '1 Stück'),
(2, 3, 12, '100 g'),
(2, 4, 6, '1 EL'),
(2, 5, 7, 'nach Geschmack'),
(2, 6, 8, 'nach Geschmack');

-- Recipe 3: Pancakes
INSERT INTO recipe_ingredients VALUES (3, 1, 13, '2 Stück'),
(3, 2, 14, '200 ml'),
(3, 3, 15, '150 g'),
(3, 4, 7, '1 Prise');

-- Recipe 4: Vegetable Curry
INSERT INTO recipe_ingredients VALUES (4, 1, 11, '1 Stück'),
(4, 2, 12, '150 g'),
(4, 3, 3, '1 Stück'),
(4, 4, 4, '1 Stück'),
(4, 5, 5, '300 g'),
(4, 6, 6, '2 EL'),
(4, 7, 7, 'nach Geschmack'),
(4, 8, 8, 'nach Geschmack');

-- Recipe 5: Fried Rice
INSERT INTO recipe_ingredients VALUES (5, 1, 10, '200 g'),
(5, 2, 3, '1 Stück'),
(5, 3, 13, '1 Stück'),
(5, 4, 11, '1 Stück'),
(5, 5, 6, '1 EL'),
(5, 6, 7, 'nach Geschmack'),
(5, 7, 8, 'nach Geschmack');

-- ===== INSERT RECIPE INSTRUCTIONS =====
-- Recipe 1
INSERT INTO recipe_instructions VALUES 
(1, 1, 'Spaghetti in Salzwasser al dente kochen.'),
(1, 2, 'Zwiebel und Knoblauch fein hacken.'),
(1, 3, 'Olivenöl erhitzen und Zwiebeln & Knoblauch anbraten.'),
(1, 4, 'Hackfleisch dazugeben und krümelig braten.'),
(1, 5, 'Tomaten hinzufügen und 15 Min. köcheln lassen.'),
(1, 6, 'Mit Salz und Pfeffer abschmecken.');

-- Recipe 2
INSERT INTO recipe_instructions VALUES 
(2, 1, 'Hähnchen in Streifen schneiden.'),
(2, 2, 'Gemüse klein schneiden.'),
(2, 3, 'Öl in Pfanne erhitzen, Hähnchen anbraten.'),
(2, 4, 'Gemüse dazugeben und mitbraten.'),
(2, 5, 'Würzen und servieren.');

-- Recipe 3
INSERT INTO recipe_instructions VALUES 
(3, 1, 'Eier, Milch und Mehl verrühren.'),
(3, 2, 'Prise Salz hinzugeben.'),
(3, 3, 'Pfanne einfetten und Teig ausbacken.');

-- Recipe 4
INSERT INTO recipe_instructions VALUES 
(4, 1, 'Gemüse klein schneiden.'),
(4, 2, 'Zwiebel und Knoblauch anbraten.'),
(4, 3, 'Gemüse dazugeben und anbraten.'),
(4, 4, 'Tomaten hinzufügen und köcheln lassen.'),
(4, 5, 'Mit Gewürzen abschmecken.');

-- Recipe 5
INSERT INTO recipe_instructions VALUES 
(5, 1, 'Reis vorkochen.'),
(5, 2, 'Gemüse klein schneiden und anbraten.'),
(5, 3, 'Ei verquirlen und mitbraten.'),
(5, 4, 'Reis hinzufügen und gut vermengen.'),
(5, 5, 'Abschmecken und servieren.');