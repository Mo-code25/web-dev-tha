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
    cook_time INT,   -- in minutes
    allergies TEXT[],
    diet TEXT[]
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

-- USER TABLE
CREATE TABLE users(
    username VARCHAR(50) NOT NULL,
    passwordhash VARCHAR(200) NOT NULL,
    user_id INT NOT NULL,
    PRIMARY KEY (user_id)
);

-- INSERT USER 
INSERT INTO users (username, passwordhash,user_id) VALUES
('admin', '3fa6f3fc4116f29d0042e9a759bb0363:ea5b59bd9a42ff735a2dc852ccfe98cdc77f12528bac0d82452984f723935a5e489a506c61dcf121ee243b81ab47eb08e6cfe0e3889584ef31b903f48e9c3784', 1);

-- ===== INSERT ALL INGREDIENTS =====
INSERT INTO ingredients (name) VALUES
('Spaghetti'),
('Rinderhackfleisch'),
('Zwiebel'),
('Knoblauchzehe'),
('Tomaten, gehackt'),
('Olivenöl'),
('Salz'),
('Pfeffer'),
('Hähnchenbrust'),
('Reis'),
('Paprika'),
('Brokkoli'),
('Eier'),
('Milch'),
('Mehl'),
('Butter'),
('Zucker'),
('Vanille'),
('Backpulver'),
('Schokolade'),
('Banane'),
('Apfel'),
('Zimt'),
('Honig'),
('Joghurt'),
('Käse'),
('Schinken'),
('Tomate'),
('Gurke'),
('Salat'),
('Karotte'),
('Kartoffel'),
('Lachs'),
('Thunfisch'),
('Nudeln'),
('Basilikum'),
('Mozzarella'),
('Parmesan'),
('Spinat'),
('Pilze'),
('Zitrone'),
('Ingwer'),
('Kokosmilch'),
('Curry'),
('Linsen'),
('Quinoa'),
('Avocado'),
('Limette'),
('Koriander'),
('Chili'),
('Sesam'),
('Sojasauce'),
('Teriyaki'),
('Wasabi'),
('Nori'),
('Rucola'),
('Walnüsse'),
('Cranberries'),
('Feta'),
('Oliven'),
('Essig'),
('Senf'),
('Mayonnaise'),
('Dill'),
('Petersilie'),
('Brot'),
('Tortilla'),
('Bohnen'),
('Mais'),
('Sahne'),
('Knoblauch'),
('Rosinen'),
('Mandeln'),
('Kokos');

-- ===== INSERT ALL 50 RECIPES =====
INSERT INTO recipes (title, description, image_path, servings, prep_time, cook_time, allergies, diet) VALUES
('Spaghetti Bolognese', 'Ein italienischer Klassiker.', 'uploads/spaghetti.webp', 4, 15, 30, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Chicken Stir Fry', 'Schnelles asiatisches Gericht mit Hähnchen und Gemüse.', 'uploads/stirfry.jpg', 2, 10, 15, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Pancakes', 'Leckere Frühstückspfannkuchen.', 'uploads/pancakes.jpg', 4, 10, 10, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Vegetable Curry', 'Würziges vegetarisches Curry.', 'uploads/curry.jpg', 3, 20, 25, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Fried Rice', 'Gebratener Reis mit Gemüse und Ei.', 'uploads/friedrice.jpg', 2, 10, 15, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Chocolate Chip Cookies', 'Klassische Schokoladenkekse', 'uploads/cookies.jpg', 24, 15, 12, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Banana Pancakes', 'Gesunde Bananenpfannkuchen', 'uploads/banana_pancakes.jpg', 3, 10, 15, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Apple Cinnamon Muffins', 'Würzige Apfel-Zimt-Muffins', 'uploads/muffins.jpg', 12, 20, 25, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('French Toast', 'Klassischer French Toast', 'uploads/french_toast.jpg', 4, 10, 8, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Honey Yogurt Bowl', 'Gesunde Joghurt-Bowl', 'uploads/yogurt_bowl.jpg', 1, 5, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Scrambled Eggs', 'Cremiges Rührei', 'uploads/scrambled_eggs.jpg', 2, 5, 8, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Omelette', 'Klassisches Omelette', 'uploads/omelette.jpg', 1, 5, 10, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Waffles', 'Knusprige Waffeln', 'uploads/waffles.jpg', 4, 10, 15, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Smoothie Bowl', 'Fruchtige Smoothie Bowl', 'uploads/smoothie_bowl.jpg', 1, 10, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Granola', 'Hausgemachtes Granola', 'uploads/granola.jpg', 8, 10, 30, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Caesar Salad', 'Klassischer Caesar Salat', 'uploads/caesar_salad.jpg', 2, 15, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Caprese Salad', 'Italienischer Caprese Salat', 'uploads/caprese.jpg', 2, 10, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Grilled Cheese Sandwich', 'Gegrilltes Käse-Sandwich', 'uploads/grilled_cheese.jpg', 1, 5, 8, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Club Sandwich', 'Dreischichtiges Club Sandwich', 'uploads/club_sandwich.jpg', 1, 15, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Tuna Salad', 'Frischer Thunfischsalat', 'uploads/tuna_salad.jpg', 2, 10, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Vegetable Soup', 'Herzhafte Gemüsesuppe', 'uploads/vegetable_soup.jpg', 4, 15, 30, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Tomato Soup', 'Cremige Tomatensuppe', 'uploads/tomato_soup.jpg', 3, 10, 25, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Pasta Salad', 'Bunter Nudelsalat', 'uploads/pasta_salad.jpg', 4, 20, 10, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Quinoa Bowl', 'Gesunde Quinoa Bowl', 'uploads/quinoa_bowl.jpg', 2, 15, 2, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Avocado Toast', 'Cremiger Avocado Toast', 'uploads/avocado_toast.jpg', 1, 5, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Grilled Salmon', 'Gegrillter Lachs mit Kräutern', 'uploads/grilled_salmon.jpg', 2, 10, 15, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Beef Stew', 'Herzhafter Rindergulasch', 'uploads/beef_stew.jpg', 6, 20, 120, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Chicken Curry', 'Würziges Hähnchen-Curry', 'uploads/chicken_curry.jpg', 4, 15, 30, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Fish Tacos', 'Mexikanische Fisch-Tacos', 'uploads/fish_tacos.jpg', 3, 20, 15, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Beef Tacos', 'Klassische Rindfleisch-Tacos', 'uploads/beef_tacos.jpg', 4, 15, 20, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Vegetable Stir Fry', 'Buntes Gemüse-Stir Fry', 'uploads/veg_stirfry.jpg', 3, 10, 12, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Mushroom Risotto', 'Cremiges Pilzrisotto', 'uploads/risotto.jpg', 4, 30, 25, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Baked Potato', 'Ofenkartoffel mit Toppings', 'uploads/baked_potato.jpg', 1, 5, 60, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Meatballs', 'Schwedische Fleischbällchen', 'uploads/meatballs.jpg', 4, 20, 25, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Lasagna', 'Klassische Lasagne', 'uploads/lasagna.jpg', 8, 45, 60, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Sushi Rolls', 'Hausgemachte Sushi Rollen', 'uploads/sushi.jpg', 4, 45, 0, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Pad Thai', 'Thailändisches Pad Thai', 'uploads/pad_thai.jpg', 2, 15, 10, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Pizza Margherita', 'Klassische Pizza Margherita', 'uploads/pizza.jpg', 2, 20, 15, ARRAY['Gluten', 'Grain'], ARRAY['Dairy Free', 'Sugar Free']),
('Ramen', 'Japanische Ramen-Suppe', 'uploads/ramen.jpg', 2, 30, 20, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Falafel', 'Knusprige Falafel-Bällchen', 'uploads/falafel.jpg', 4, 25, 15, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Greek Salad', 'Traditioneller griechischer Salat', 'uploads/greek_salad.jpg', 3, 15, 0, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Chicken Tikka Masala', 'Indisches Chicken Tikka Masala', 'uploads/tikka_masala.jpg', 4, 20, 30, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Bibimbap', 'Koreanische Bibimbap-Bowl', 'uploads/bibimbap.jpg', 2, 30, 15, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Paella', 'Spanische Paella', 'uploads/paella.jpg', 6, 25, 35, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Pho', 'Vietnamesische Pho-Suppe', 'uploads/pho.jpg', 2, 40, 30, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Quesadilla', 'Käse-Quesadilla', 'uploads/quesadilla.jpg', 2, 5, 8, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Instant Noodles Upgrade', 'Aufgepeppte Instant-Nudeln', 'uploads/instant_noodles.jpg', 1, 5, 5, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Egg Fried Rice', 'Einfacher Eier-Bratreis', 'uploads/egg_fried_rice.jpg', 2, 8, 10, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Grilled Chicken', 'Gegrilltes Hähnchen', 'uploads/grilled_chicken.jpg', 3, 10, 20, ARRAY[]::TEXT[], ARRAY[]::TEXT[]),
('Vegetable Wrap', 'Gesunder Gemüse-Wrap', 'uploads/veggie_wrap.jpg', 1, 10, 0, ARRAY[]::TEXT[], ARRAY[]::TEXT[]);


-- ===== INSERT ALL RECIPE INGREDIENTS =====

-- Recipe 1: Spaghetti Bolognese
INSERT INTO recipe_ingredients VALUES 
(1, 1, 1, '200 g'), (1, 2, 2, '300 g'), (1, 3, 3, '1 Stück'), (1, 4, 4, '2 Stück'),
(1, 5, 5, '400 g'), (1, 6, 6, '2 EL'), (1, 7, 7, 'nach Geschmack'), (1, 8, 8, 'nach Geschmack');

-- Recipe 2: Chicken Stir Fry
INSERT INTO recipe_ingredients VALUES 
(2, 1, 9, '200 g'), (2, 2, 11, '1 Stück'), (2, 3, 12, '100 g'), (2, 4, 6, '1 EL'),
(2, 5, 7, 'nach Geschmack'), (2, 6, 8, 'nach Geschmack');

-- Recipe 3: Pancakes
INSERT INTO recipe_ingredients VALUES 
(3, 1, 13, '2 Stück'), (3, 2, 14, '200 ml'), (3, 3, 15, '150 g'), (3, 4, 7, '1 Prise');

-- Recipe 4: Vegetable Curry
INSERT INTO recipe_ingredients VALUES 
(4, 1, 11, '1 Stück'), (4, 2, 12, '150 g'), (4, 3, 3, '1 Stück'), (4, 4, 4, '1 Stück'),
(4, 5, 5, '300 g'), (4, 6, 6, '2 EL'), (4, 7, 7, 'nach Geschmack'), (4, 8, 8, 'nach Geschmack');

-- Recipe 5: Fried Rice
INSERT INTO recipe_ingredients VALUES 
(5, 1, 10, '200 g'), (5, 2, 3, '1 Stück'), (5, 3, 13, '1 Stück'), (5, 4, 11, '1 Stück'),
(5, 5, 6, '1 EL'), (5, 6, 7, 'nach Geschmack'), (5, 7, 8, 'nach Geschmack');

-- Recipe 6: Chocolate Chip Cookies
INSERT INTO recipe_ingredients VALUES 
(6, 1, 15, '2 Tassen'), (6, 2, 16, '1/2 Tasse'), (6, 3, 17, '3/4 Tasse'), (6, 4, 13, '1 Stück'),
(6, 5, 18, '1 TL'), (6, 6, 19, '1/2 TL'), (6, 7, 20, '1/2 Tasse'), (6, 8, 7, '1 Prise');

-- Recipe 7: Banana Pancakes
INSERT INTO recipe_ingredients VALUES 
(7, 1, 21, '2 Stück'), (7, 2, 13, '2 Stück'), (7, 3, 15, '1/4 Tasse'), (7, 4, 14, '2 EL'), (7, 5, 7, '1 Prise');

-- Recipe 8: Apple Cinnamon Muffins
INSERT INTO recipe_ingredients VALUES 
(8, 1, 22, '2 Stück'), (8, 2, 15, '2 Tassen'), (8, 3, 17, '1/2 Tasse'), (8, 4, 23, '1 TL'),
(8, 5, 19, '2 TL'), (8, 6, 13, '1 Stück'), (8, 7, 14, '1 Tasse'), (8, 8, 6, '1/4 Tasse');

-- Recipe 9: French Toast
INSERT INTO recipe_ingredients VALUES 
(9, 1, 13, '4 Stück'), (9, 2, 14, '1/2 Tasse'), (9, 3, 18, '1 TL'), (9, 4, 23, '1/2 TL'), (9, 5, 16, '2 EL');

-- Recipe 10: Honey Yogurt Bowl
INSERT INTO recipe_ingredients VALUES 
(10, 1, 25, '1 Tasse'), (10, 2, 24, '2 EL'), (10, 3, 21, '1/2 Stück'), (10, 4, 57, '2 EL');

-- Recipe 11: Scrambled Eggs
INSERT INTO recipe_ingredients VALUES 
(11, 1, 13, '4 Stück'), (11, 2, 14, '2 EL'), (11, 3, 16, '1 EL'), (11, 4, 7, 'nach Geschmack'), (11, 5, 8, 'nach Geschmack');

-- Recipe 12: Omelette
INSERT INTO recipe_ingredients VALUES 
(12, 1, 13, '3 Stück'), (12, 2, 26, '1/4 Tasse'), (12, 3, 16, '1 EL'), (12, 4, 7, 'nach Geschmack'), (12, 5, 8, 'nach Geschmack');

-- Recipe 13: Waffles
INSERT INTO recipe_ingredients VALUES 
(13, 1, 15, '2 Tassen'), (13, 2, 13, '2 Stück'), (13, 3, 14, '1 3/4 Tassen'), (13, 4, 16, '1/2 Tasse'),
(13, 5, 17, '2 EL'), (13, 6, 19, '2 TL'), (13, 7, 7, '1/2 TL');

-- Recipe 14: Smoothie Bowl
INSERT INTO recipe_ingredients VALUES 
(14, 1, 21, '1 Stück'), (14, 2, 22, '1/2 Stück'), (14, 3, 25, '1/2 Tasse'), (14, 4, 57, '1 EL'), (14, 5, 24, '1 TL');

-- Recipe 15: Granola
INSERT INTO recipe_ingredients VALUES 
(15, 1, 69, '3 Tassen'), (15, 2, 70, '1/2 Tasse'), (15, 3, 24, '1/3 Tasse'), (15, 4, 6, '1/4 Tasse'),
(15, 5, 23, '1 TL'), (15, 6, 68, '1/2 Tasse'), (15, 7, 71, '1/2 Tasse');

-- Recipe 16: Caesar Salad
INSERT INTO recipe_ingredients VALUES 
(16, 1, 30, '1 Kopf'), (16, 2, 38, '1/4 Tasse'), (16, 3, 62, '2 EL'), (16, 4, 41, '1 Stück'), (16, 5, 4, '1 Stück');

-- Recipe 17: Caprese Salad
INSERT INTO recipe_ingredients VALUES 
(17, 1, 28, '3 Stück'), (17, 2, 37, '200 g'), (17, 3, 36, '2 EL'), (17, 4, 6, '2 EL'), (17, 5, 7, 'nach Geschmack'), (17, 6, 8, 'nach Geschmack');

-- Recipe 18: Grilled Cheese Sandwich
INSERT INTO recipe_ingredients VALUES 
(18, 1, 65, '4 Scheiben'), (18, 2, 26, '2 Scheiben'), (18, 3, 16, '2 EL');

-- Recipe 19: Club Sandwich
INSERT INTO recipe_ingredients VALUES 
(19, 1, 65, '3 Scheiben'), (19, 2, 27, '3 Scheiben'), (19, 3, 28, '2 Scheiben'), (19, 4, 30, '2 Blätter'), (19, 5, 62, '1 EL');

-- Recipe 20: Tuna Salad
INSERT INTO recipe_ingredients VALUES 
(20, 1, 34, '200 g'), (20, 2, 62, '2 EL'), (20, 3, 3, '1/4 Stück'), (20, 4, 41, '1 TL'), (20, 5, 7, 'nach Geschmack'), (20, 6, 8, 'nach Geschmack');

-- Recipe 21: Vegetable Soup
INSERT INTO recipe_ingredients VALUES 
(21, 1, 31, '2 Stück'), (21, 2, 32, '2 Stück'), (21, 3, 3, '1 Stück'), (21, 4, 12, '200 g'), (21, 5, 6, '2 EL'), (21, 6, 7, 'nach Geschmack'), (21, 7, 8, 'nach Geschmack');

-- Recipe 22: Tomato Soup
INSERT INTO recipe_ingredients VALUES 
(22, 1, 5, '800 g'), (22, 2, 3, '1 Stück'), (22, 3, 4, '2 Stück'), (22, 4, 67, '200 ml'), (22, 5, 6, '2 EL'), (22, 6, 7, 'nach Geschmack'), (22, 7, 8, 'nach Geschmack');

-- Recipe 23: Pasta Salad
INSERT INTO recipe_ingredients VALUES 
(23, 1, 35, '300 g'), (23, 2, 28, '2 Stück'), (23, 3, 29, '1 Stück'), (23, 4, 11, '1 Stück'), (23, 5, 6, '3 EL'), (23, 6, 60, '1 EL'), (23, 7, 7, 'nach Geschmack'), (23, 8, 8, 'nach Geschmack');

-- Recipe 24: Quinoa Bowl
INSERT INTO recipe_ingredients VALUES 
(24, 1, 46, '1 Tasse'), (24, 2, 47, '1/2 Stück'), (24, 3, 28, '1 Stück'), (24, 4, 29, '1/2 Stück'), (24, 5, 6, '2 EL'), (24, 6, 48, '1 TL'), (24, 7, 7, 'nach Geschmack');

-- Recipe 25: Avocado Toast
INSERT INTO recipe_ingredients VALUES 
(25, 1, 65, '2 Scheiben'), (25, 2, 47, '1 Stück'), (25, 3, 48, '1 TL'), (25, 4, 7, 'nach Geschmack'), (25, 5, 8, 'nach Geschmack');

-- Recipe 26: Grilled Salmon
INSERT INTO recipe_ingredients VALUES 
(26, 1, 33, '400 g'), (26, 2, 41, '1 Stück'), (26, 3, 6, '2 EL'), (26, 4, 63, '1 EL'), (26, 5, 7, 'nach Geschmack'), (26, 6, 8, 'nach Geschmack');

-- Recipe 27: Beef Stew
INSERT INTO recipe_ingredients VALUES 
(27, 1, 2, '600 g'), (27, 2, 32, '3 Stück'), (27, 3, 3, '2 Stück'), (27, 4, 31, '2 Stück'), (27, 5, 6, '2 EL'), (27, 6, 7, 'nach Geschmack'), (27, 7, 8, 'nach Geschmack');

-- Recipe 28: Chicken Curry
INSERT INTO recipe_ingredients VALUES 
(28, 1, 9, '500 g'), (28, 2, 43, '400 ml'), (28, 3, 44, '2 EL'), (28, 4, 3, '1 Stück'), (28, 5, 42, '1 Stück'), (28, 6, 6, '2 EL');

-- Recipe 29: Fish Tacos
INSERT INTO recipe_ingredients VALUES 
(29, 1, 33, '300 g'), (29, 2, 66, '4 Stück'), (29, 3, 47, '1 Stück'), (29, 4, 48, '1 TL'), (29, 5, 30, '1 Tasse'), (29, 6, 7, 'nach Geschmack');

-- Recipe 30: Beef Tacos
INSERT INTO recipe_ingredients VALUES 
(30, 1, 2, '400 g'), (30, 2, 66, '6 Stück'), (30, 3, 26, '1 Tasse'), (30, 4, 28, '2 Stück'), (30, 5, 3, '1/2 Stück'), (30, 6, 7, 'nach Geschmack'), (30, 7, 8, 'nach Geschmack');

-- Recipe 31: Vegetable Stir Fry
INSERT INTO recipe_ingredients VALUES 
(31, 1, 11, '1 Stück'), (31, 2, 12, '150 g'), (31, 3, 31, '1 Stück'), (31, 4, 40, '100 g'), (31, 5, 6, '2 EL'), (31, 6, 52, '2 EL'), (31, 7, 7, 'nach Geschmack');

-- Recipe 32: Mushroom Risotto
INSERT INTO recipe_ingredients VALUES 
(32, 1, 10, '1 1/2 Tassen'), (32, 2, 40, '300 g'), (32, 3, 3, '1 Stück'), (32, 4, 38, '1/2 Tasse'), (32, 5, 16, '2 EL'), (32, 6, 6, '2 EL');

-- Recipe 33: Baked Potato
INSERT INTO recipe_ingredients VALUES 
(33, 1, 32, '4 Stück'), (33, 2, 16, '2 EL'), (33, 3, 26, '1/2 Tasse'), (33, 4, 7, 'nach Geschmack'), (33, 5, 8, 'nach Geschmack');

-- Recipe 34: Meatballs
INSERT INTO recipe_ingredients VALUES 
(34, 1, 2, '500 g'), (34, 2, 15, '1/2 Tasse'), (34, 3, 13, '1 Stück'), (34, 4, 3, '1/2 Stück'), (34, 5, 7, 'nach Geschmack'), (34, 6, 8, 'nach Geschmack');

-- Recipe 35: Lasagna
INSERT INTO recipe_ingredients VALUES 
(35, 1, 35, '12 Blätter'), (35, 2, 2, '500 g'), (35, 3, 5, '500 g'), (35, 4, 37, '300 g'), (35, 5, 38, '100 g'), (35, 6, 3, '1 Stück'), (35, 7, 4, '2 Stück');

-- Recipe 36: Sushi Rolls
INSERT INTO recipe_ingredients VALUES 
(36, 1, 10, '2 Tassen'), (36, 2, 33, '200 g'), (36, 3, 55, '4 Blätter'), (36, 4, 29, '1 Stück'), (36, 5, 47, '1/2 Stück'), (36, 6, 54, '1 TL');

-- Recipe 37: Pad Thai
INSERT INTO recipe_ingredients VALUES 
(37, 1, 35, '200 g'), (37, 2, 9, '150 g'), (37, 3, 13, '2 Stück'), (37, 4, 52, '3 EL'), (37, 5, 24, '2 EL'), (37, 6, 49, '1 Stück');

-- Recipe 38: Pizza Margherita
INSERT INTO recipe_ingredients VALUES 
(38, 1, 15, '300 g'), (38, 2, 5, '200 g'), (38, 3, 37, '150 g'), (38, 4, 36, '2 EL'), (38, 5, 6, '3 EL'), (38, 6, 7, '1 TL');

-- Recipe 39: Ramen
INSERT INTO recipe_ingredients VALUES 
(39, 1, 35, '2 Portionen'), (39, 2, 13, '2 Stück'), (39, 3, 39, '100 g'), (39, 4, 4, '2 Stück'), (39, 5, 52, '2 EL'), (39, 6, 42, '1 Stück');

-- Recipe 40: Falafel
INSERT INTO recipe_ingredients VALUES 
(40, 1, 45, '2 Tassen'), (40, 2, 3, '1 Stück'), (40, 3, 4, '3 Stück'), (40, 4, 64, '2 EL'), (40, 5, 49, '1 EL'), (40, 6, 15, '2 EL');

-- Recipe 41: Greek Salad
INSERT INTO recipe_ingredients VALUES 
(41, 1, 28, '3 Stück'), (41, 2, 29, '1 Stück'), (41, 3, 59, '100 g'), (41, 4, 59, '1/4 Tasse'), (41, 5, 6, '3 EL'), (41, 6, 60, '1 EL');

-- Recipe 42: Chicken Tikka Masala
INSERT INTO recipe_ingredients VALUES 
(42, 1, 9, '500 g'), (42, 2, 43, '400 ml'), (42, 3, 44, '2 EL'), (42, 4, 5, '400 g'), (42, 5, 25, '200 ml'), (42, 6, 42, '1 Stück');

-- Recipe 43: Bibimbap
INSERT INTO recipe_ingredients VALUES 
(43, 1, 10, '2 Tassen'), (43, 2, 31, '1 Stück'), (43, 3, 39, '100 g'), (43, 4, 13, '2 Stück'), (43, 5, 52, '2 EL'), (43, 6, 51, '1 EL');

-- Recipe 44: Paella
INSERT INTO recipe_ingredients VALUES 
(44, 1, 10, '2 Tassen'), (44, 2, 9, '200 g'), (44, 3, 33, '200 g'), (44, 4, 11, '1 Stück'), (44, 5, 6, '3 EL'), (44, 6, 7, 'nach Geschmack');




-- ===== INSERT ALL RECIPE INSTRUCTIONS =====

-- Recipe 1: Spaghetti Bolognese
INSERT INTO recipe_instructions VALUES 
(1, 1, 'Spaghetti nach Packungsanweisung kochen.'),
(1, 2, 'Zwiebel und Knoblauch klein hacken und in Olivenöl anbraten.'),
(1, 3, 'Hackfleisch hinzufügen und krümelig braten.'),
(1, 4, 'Tomaten hinzugeben und 20 Minuten köcheln lassen.'),
(1, 5, 'Mit Salz und Pfeffer abschmecken und über die Spaghetti geben.');

-- Recipe 2: Chicken Stir Fry
INSERT INTO recipe_instructions VALUES 
(2, 1, 'Hähnchenbrust in Streifen schneiden.'),
(2, 2, 'Gemüse in mundgerechte Stücke schneiden.'),
(2, 3, 'Öl in einer Pfanne erhitzen.'),
(2, 4, 'Hähnchen anbraten bis es durch ist.'),
(2, 5, 'Gemüse hinzufügen und 5 Minuten braten.'),
(2, 6, 'Mit Salz und Pfeffer würzen und servieren.');

-- Recipe 3: Pancakes
INSERT INTO recipe_instructions VALUES 
(3, 1, 'Mehl und Salz in einer Schüssel vermischen.'),
(3, 2, 'Eier und Milch verrühren.'),
(3, 3, 'Zu den trockenen Zutaten geben und glatten Teig rühren.'),
(3, 4, 'Pfanne erhitzen und kleine Portionen des Teigs hineingeben.'),
(3, 5, 'Von beiden Seiten goldbraun backen.');

-- Recipe 4: Vegetable Curry
INSERT INTO recipe_instructions VALUES 
(4, 1, 'Zwiebel und Knoblauch in Öl anbraten.'),
(4, 2, 'Gemüse hinzufügen und kurz anbraten.'),
(4, 3, 'Tomaten und Gewürze hinzugeben.'),
(4, 4, '20 Minuten köcheln lassen.'),
(4, 5, 'Mit Salz und Pfeffer abschmecken.');

-- Recipe 5: Fried Rice
INSERT INTO recipe_instructions VALUES 
(5, 1, 'Reis am Vortag kochen und abkühlen lassen.'),
(5, 2, 'Zwiebel hacken, Ei verquirlen.'),
(5, 3, 'Öl in der Pfanne erhitzen, Ei stocken lassen.'),
(5, 4, 'Zwiebel und Paprika anbraten.'),
(5, 5, 'Reis hinzufügen und alles vermischen.'),
(5, 6, 'Mit Salz und Pfeffer würzen.');

-- Recipe 6: Chocolate Chip Cookies
INSERT INTO recipe_instructions VALUES 
(6, 1, 'Ofen auf 180°C vorheizen.'),
(6, 2, 'Butter und Zucker cremig rühren.'),
(6, 3, 'Ei und Vanille unterrühren.'),
(6, 4, 'Mehl, Backpulver und Salz vermischen und unterrühren.'),
(6, 5, 'Schokoladenstücke unterheben.'),
(6, 6, 'Teig portionsweise auf Backblech setzen.'),
(6, 7, '10-12 Minuten backen bis goldbraun.');

-- Recipe 7: Banana Pancakes
INSERT INTO recipe_instructions VALUES 
(7, 1, 'Bananen zerdrücken.'),
(7, 2, 'Mit Eiern vermengen.'),
(7, 3, 'Mehl und Milch hinzufügen, glatten Teig rühren.'),
(7, 4, 'Mit Salz würzen.'),
(7, 5, 'In heißer Pfanne kleine Pancakes backen.');

-- Recipe 8: Apple Cinnamon Muffins
INSERT INTO recipe_instructions VALUES 
(8, 1, 'Ofen auf 180°C vorheizen.'),
(8, 2, 'Äpfel schälen und würfeln.'),
(8, 3, 'Mehl, Zucker, Zimt und Backpulver vermischen.'),
(8, 4, 'Ei, Milch und Öl verrühren.'),
(8, 5, 'Nasse und trockene Zutaten vermischen.'),
(8, 6, 'Äpfel unterheben.'),
(8, 7, 'In Muffinformen füllen und 20-25 Minuten backen.');

-- Recipe 9: French Toast
INSERT INTO recipe_instructions VALUES 
(9, 1, 'Eier, Milch, Vanille und Zimt verquirlen.'),
(9, 2, 'Brotscheiben in die Mischung tauchen.'),
(9, 3, 'Butter in der Pfanne erhitzen.'),
(9, 4, 'Brotscheiben von beiden Seiten goldbraun braten.'),
(9, 5, 'Warm servieren.');

-- Recipe 10: Honey Yogurt Bowl
INSERT INTO recipe_instructions VALUES 
(10, 1, 'Joghurt in eine Schüssel geben.'),
(10, 2, 'Honig einrühren.'),
(10, 3, 'Banane in Scheiben schneiden.'),
(10, 4, 'Mit Nüssen garnieren und servieren.');

-- Recipe 11: Scrambled Eggs
INSERT INTO recipe_instructions VALUES 
(11, 1, 'Eier mit Milch verquirlen.'),
(11, 2, 'Mit Salz und Pfeffer würzen.'),
(11, 3, 'Butter in der Pfanne schmelzen.'),
(11, 4, 'Eimischung hinzugeben und bei niedriger Hitze stocken lassen.'),
(11, 5, 'Dabei ständig rühren bis cremig.');

-- Recipe 12: Omelette
INSERT INTO recipe_instructions VALUES 
(12, 1, 'Eier mit Salz und Pfeffer verquirlen.'),
(12, 2, 'Butter in der Pfanne schmelzen.'),
(12, 3, 'Eier hineingeben und stocken lassen.'),
(12, 4, 'Käse auf eine Hälfte geben.'),
(12, 5, 'Omelette zusammenklappen und servieren.');

-- Recipe 13: Waffles
INSERT INTO recipe_instructions VALUES 
(13, 1, 'Mehl, Zucker, Backpulver und Salz vermischen.'),
(13, 2, 'Eier, Milch und geschmolzene Butter verrühren.'),
(13, 3, 'Zu den trockenen Zutaten geben und vermischen.'),
(13, 4, 'Waffeleisen vorheizen.'),
(13, 5, 'Teig portionsweise backen bis goldbraun.');

-- Recipe 14: Smoothie Bowl
INSERT INTO recipe_instructions VALUES 
(14, 1, 'Banane und Apfel schälen.'),
(14, 2, 'Mit Joghurt und Honig mixen.'),
(14, 3, 'In eine Schüssel geben.'),
(14, 4, 'Mit Nüssen und Früchten garnieren.');

-- Recipe 15: Granola
INSERT INTO recipe_instructions VALUES 
(15, 1, 'Ofen auf 160°C vorheizen.'),
(15, 2, 'Haferflocken, Nüsse und Zimt vermischen.'),
(15, 3, 'Honig und Öl erwärmen und über die Mischung geben.'),
(15, 4, 'Alles gut vermischen.'),
(15, 5, 'Auf Backblech verteilen und 25-30 Minuten rösten.'),
(15, 6, 'Gelegentlich wenden.'),
(15, 7, 'Abkühlen lassen und Cranberries untermischen.');

-- Recipe 16: Caesar Salad
INSERT INTO recipe_instructions VALUES 
(16, 1, 'Salat waschen und in Stücke reißen.'),
(16, 2, 'Knoblauch pressen.'),
(16, 3, 'Mit Parmesan und Essig vermischen.'),
(16, 4, 'Zitrone auspressen und hinzugeben.'),
(16, 5, 'Alles gut vermengen und servieren.');

-- Recipe 17: Caprese Salad
INSERT INTO recipe_instructions VALUES 
(17, 1, 'Tomaten und Mozzarella in Scheiben schneiden.'),
(17, 2, 'Abwechselnd auf Teller anrichten.'),
(17, 3, 'Basilikumblätter dazwischen legen.'),
(17, 4, 'Mit Olivenöl beträufeln.'),
(17, 5, 'Mit Salz und Pfeffer würzen.');

-- Recipe 18: Grilled Cheese Sandwich
INSERT INTO recipe_instructions VALUES 
(18, 1, 'Käse zwischen zwei Brotscheiben legen.'),
(18, 2, 'Butter außen auf das Brot streichen.'),
(18, 3, 'In heißer Pfanne von beiden Seiten goldbraun braten.'),
(18, 4, 'Bis der Käse schmilzt.');

-- Recipe 19: Club Sandwich
INSERT INTO recipe_instructions VALUES 
(19, 1, 'Brot toasten.'),
(19, 2, 'Mayonnaise auf alle Scheiben streichen.'),
(19, 3, 'Schinken, Tomaten und Salat schichten.'),
(19, 4, 'Mit Zahnstochern fixieren.'),
(19, 5, 'Diagonal halbieren und servieren.');

-- Recipe 20: Tuna Salad
INSERT INTO recipe_instructions VALUES 
(20, 1, 'Thunfisch abtropfen lassen.'),
(20, 2, 'Zwiebel fein hacken.'),
(20, 3, 'Mit Mayonnaise und Senf vermischen.'),
(20, 4, 'Mit Salz und Pfeffer abschmecken.'),
(20, 5, 'Gekühlt servieren.');

-- Recipe 21: Vegetable Soup
INSERT INTO recipe_instructions VALUES 
(21, 1, 'Gemüse waschen und schneiden.'),
(21, 2, 'Zwiebel in Öl anbraten.'),
(21, 3, 'Gemüse hinzufügen und kurz anbraten.'),
(21, 4, 'Mit Wasser aufgießen.'),
(21, 5, '25 Minuten köcheln lassen.'),
(21, 6, 'Mit Salz und Pfeffer würzen.');

-- Recipe 22: Tomato Soup
INSERT INTO recipe_instructions VALUES 
(22, 1, 'Zwiebel und Knoblauch in Öl anbraten.'),
(22, 2, 'Tomaten hinzufügen.'),
(22, 3, '20 Minuten köcheln lassen.'),
(22, 4, 'Sahne einrühren.'),
(22, 5, 'Pürieren und mit Salz und Pfeffer abschmecken.');

-- Recipe 23: Pasta Salad
INSERT INTO recipe_instructions VALUES 
(23, 1, 'Nudeln nach Packungsanweisung kochen.'),
(23, 2, 'Abkühlen lassen.'),
(23, 3, 'Gemüse würfeln.'),
(23, 4, 'Alles mit Olivenöl und Essig vermischen.'),
(23, 5, 'Mit Salz und Pfeffer würzen.'),
(23, 6, 'Durchziehen lassen.');

-- Recipe 24: Quinoa Bowl
INSERT INTO recipe_instructions VALUES 
(24, 1, 'Quinoa kochen.'),
(24, 2, 'Gemüse würfeln.'),
(24, 3, 'Avocado in Scheiben schneiden.'),
(24, 4, 'Alles in einer Schüssel anrichten.'),
(24, 5, 'Mit Olivenöl, Limettensaft und Koriander würzen.');

-- Recipe 25: Avocado Toast
INSERT INTO recipe_instructions VALUES 
(25, 1, 'Brot toasten.'),
(25, 2, 'Avocado zerdrücken.'),
(25, 3, 'Mit Limettensaft vermischen.'),
(25, 4, 'Auf das Brot streichen.'),
(25, 5, 'Mit Salz und Pfeffer würzen.');

-- Recipe 26: Grilled Salmon
INSERT INTO recipe_instructions VALUES 
(26, 1, 'Lachs mit Olivenöl bestreichen.'),
(26, 2, 'Zitrone auspressen.'),
(26, 3, 'Mit Dill, Salz und Pfeffer würzen.'),
(26, 4, 'Grill vorheizen.'),
(26, 5, 'Lachs 6-8 Minuten pro Seite grillen.');

-- Recipe 27: Beef Stew
INSERT INTO recipe_instructions VALUES 
(27, 1, 'Fleisch in Würfel schneiden.'),
(27, 2, 'In Öl anbraten.'),
(27, 3, 'Gemüse hinzufügen.'),
(27, 4, 'Mit Wasser aufgießen.'),
(27, 5, '2 Stunden schmoren lassen.'),
(27, 6, 'Mit Salz und Pfeffer abschmecken.');

-- Recipe 28: Chicken Curry
INSERT INTO recipe_instructions VALUES 
(28, 1, 'Hähnchen in Stücke schneiden.'),
(28, 2, 'Zwiebel und Ingwer anbraten.'),
(28, 3, 'Curry-Pulver hinzufügen.'),
(28, 4, 'Hähnchen anbraten.'),
(28, 5, 'Kokosmilch hinzugießen.'),
(28, 6, '20 Minuten köcheln lassen.');

-- Recipe 29: Fish Tacos
INSERT INTO recipe_instructions VALUES 
(29, 1, 'Fisch würzen und braten.'),
(29, 2, 'Avocado zerdrücken.'),
(29, 3, 'Mit Limettensaft vermischen.'),
(29, 4, 'Tortillas erwärmen.'),
(29, 5, 'Mit Fisch, Avocado und Salat füllen.');

-- Recipe 30: Beef Tacos
INSERT INTO recipe_instructions VALUES 
(30, 1, 'Hackfleisch anbraten.'),
(30, 2, 'Zwiebel hinzufügen.'),
(30, 3, 'Mit Gewürzen würzen.'),
(30, 4, 'Tortillas erwärmen.'),
(30, 5, 'Mit Fleisch, Käse und Tomaten füllen.');

-- Recipe 31: Vegetable Stir Fry
INSERT INTO recipe_instructions VALUES 
(31, 1, 'Gemüse in Streifen schneiden.'),
(31, 2, 'Öl in der Pfanne erhitzen.'),
(31, 3, 'Gemüse nacheinander anbraten.'),
(31, 4, 'Mit Sojasauce ablöschen.'),
(31, 5, 'Mit Salz würzen und servieren.');

-- Recipe 32: Mushroom Risotto
INSERT INTO recipe_instructions VALUES 
(32, 1, 'Pilze putzen und schneiden.'),
(32, 2, 'Zwiebel in Butter anbraten.'),
(32, 3, 'Reis hinzufügen und anrösten.'),
(32, 4, 'Nach und nach warme Brühe hinzugeben.'),
(32, 5, 'Pilze unterheben.'),
(32, 6, 'Parmesan einrühren.');

-- Recipe 33: Baked Potato
INSERT INTO recipe_instructions VALUES 
(33, 1, 'Ofen auf 200°C vorheizen.'),
(33, 2, 'Kartoffeln waschen und einstechen.'),
(33, 3, '45-60 Minuten backen.'),
(33, 4, 'Aufschneiden.'),
(33, 5, 'Mit Butter und Käse garnieren.');

-- Recipe 34: Meatballs
INSERT INTO recipe_instructions VALUES 
(34, 1, 'Hackfleisch mit Ei und Semmelbröseln vermischen.'),
(34, 2, 'Zwiebel fein hacken und hinzufügen.'),
(34, 3, 'Mit Salz und Pfeffer würzen.'),
(34, 4, 'Bällchen formen.'),
(34, 5, 'In heißem Öl rundherum anbraten.'),
(34, 6, '15 Minuten fertig garen.');

-- Recipe 35: Lasagna
INSERT INTO recipe_instructions VALUES 
(35, 1, 'Ofen auf 180°C vorheizen.'),
(35, 2, 'Hackfleisch mit Zwiebel und Knoblauch anbraten.'),
(35, 3, 'Tomaten hinzufügen und köcheln lassen.'),
(35, 4, 'Lasagneblätter, Fleischsauce und Käse schichten.'),
(35, 5, 'Mit Käse abschließen.'),
(35, 6, '45 Minuten backen.');

-- Recipe 36: Sushi Rolls
INSERT INTO recipe_instructions VALUES 
(36, 1, 'Sushi-Reis kochen und würzen.'),
(36, 2, 'Nori-Blatt auf Bambusmatte legen.'),
(36, 3, 'Reis dünn auftragen.'),
(36, 4, 'Fisch und Gemüse in die Mitte legen.'),
(36, 5, 'Fest zusammenrollen.'),
(36, 6, 'Mit scharfem Messer schneiden.');

-- Recipe 37: Pad Thai
INSERT INTO recipe_instructions VALUES 
(37, 1, 'Nudeln in warmem Wasser einweichen.'),
(37, 2, 'Hähnchen in Streifen schneiden.'),
(37, 3, 'Eier verquirlen.'),
(37, 4, 'Hähnchen anbraten.'),
(37, 5, 'Nudeln und Sauce hinzufügen.'),
(37, 6, 'Ei einrühren und servieren.');

-- Recipe 38: Pizza Margherita
INSERT INTO recipe_instructions VALUES 
(38, 1, 'Ofen auf 250°C vorheizen.'),
(38, 2, 'Teig ausrollen.'),
(38, 3, 'Mit Tomatensoße bestreichen.'),
(38, 4, 'Mozzarella und Basilikum belegen.'),
(38, 5, 'Mit Olivenöl beträufeln.'),
(38, 6, '10-12 Minuten backen.');

-- Recipe 39: Ramen
INSERT INTO recipe_instructions VALUES 
(39, 1, 'Nudeln kochen.'),
(39, 2, 'Brühe erhitzen.'),
(39, 3, 'Eier weich kochen.'),
(39, 4, 'Spinat blanchieren.'),
(39, 5, 'Alles in Schüssel anrichten.'),
(39, 6, 'Mit Sojasauce würzen.');

-- Recipe 40: Falafel
INSERT INTO recipe_instructions VALUES 
(40, 1, 'Linsen über Nacht einweichen.'),
(40, 2, 'Mit Zwiebel und Knoblauch pürieren.'),
(40, 3, 'Petersilie und Gewürze hinzufügen.'),
(40, 4, 'Mehl unterkneten.'),
(40, 5, 'Bällchen formen.'),
(40, 6, 'In heißem Öl frittieren.');

-- Recipe 41: Greek Salad
INSERT INTO recipe_instructions VALUES 
(41, 1, 'Tomaten und Gurken würfeln.'),
(41, 2, 'Feta-Käse zerbröckeln.'),
(41, 3, 'Oliven hinzufügen.'),
(41, 4, 'Mit Olivenöl und Essig anmachen.'),
(41, 5, 'Gut vermischen und servieren.');

-- Recipe 42: Chicken Tikka Masala
INSERT INTO recipe_instructions VALUES 
(42, 1, 'Hähnchen marinieren.'),
(42, 2, 'In der Pfanne anbraten.'),
(42, 3, 'Zwiebel und Ingwer anbraten.'),
(42, 4, 'Curry-Pulver hinzufügen.'),
(42, 5, 'Tomaten und Sahne hinzugeben.'),
(42, 6, 'Hähnchen hinzufügen und schmoren.');

-- Recipe 43: Bibimbap
INSERT INTO recipe_instructions VALUES 
(43, 1, 'Reis kochen.'),
(43, 2, 'Gemüse separat anbraten.'),
(43, 3, 'Eier braten.'),
(43, 4, 'Alles in Schüssel anrichten.'),
(43, 5, 'Mit Sojasauce und Sesamöl servieren.');

-- Recipe 44: Paella
INSERT INTO recipe_instructions VALUES 
(44, 1, 'Hähnchen und Fisch vorbereiten.'),
(44, 2, 'In Paella-Pfanne anbraten.'),
(44, 3, 'Reis hinzufügen.'),
(44, 4, 'Mit Brühe aufgießen.'),
(44, 5, 'Gemüse hinzufügen.'),
(44, 6, '20 Minuten köcheln lassen.');

-- Recipe 45: Pho (Missing recipe - adding based on typical recipe)
INSERT INTO recipe_instructions VALUES 
(45, 1, 'Brühe mit Gewürzen kochen.'),
(45, 2, 'Nudeln separat kochen.'),
(45, 3, 'Fleisch dünn schneiden.'),
(45, 4, 'Nudeln in Schüssel geben.'),
(45, 5, 'Mit heißer Brühe übergießen.'),
(45, 6, 'Mit Kräutern garnieren.');

-- Recipe 46: Quesadilla
INSERT INTO recipe_instructions VALUES 
(46, 1, 'Käse zwischen Tortillas legen.'),
(46, 2, 'In heißer Pfanne von beiden Seiten braten.'),
(46, 3, 'Bis der Käse schmilzt.'),
(46, 4, 'In Dreiecke schneiden.'),
(46, 5, 'Warm servieren.');

-- Recipe 47: Instant Noodles Upgrade
INSERT INTO recipe_instructions VALUES 
(47, 1, 'Nudeln nach Anleitung kochen.'),
(47, 2, 'Ei hinzufügen.'),
(47, 3, 'Gemüse hinzugeben.'),
(47, 4, 'Würzpaste einrühren.'),
(47, 5, 'Heiß servieren.');

-- Recipe 48: Egg Fried Rice
INSERT INTO recipe_instructions VALUES 
(48, 1, 'Reis vom Vortag verwenden.'),
(48, 2, 'Eier verquirlen und stocken lassen.'),
(48, 3, 'Reis in der Pfanne anbraten.'),
(48, 4, 'Ei unterheben.'),
(48, 5, 'Mit Sojasauce würzen.');

-- Recipe 49: Grilled Chicken
INSERT INTO recipe_instructions VALUES 
(49, 1, 'Hähnchen marinieren.'),
(49, 2, 'Grill vorheizen.'),
(49, 3, 'Hähnchen von beiden Seiten grillen.'),
(49, 4, 'Bis es durch ist.'),
(49, 5, 'Ruhen lassen und servieren.');

-- Recipe 50: Vegetable Wrap
INSERT INTO recipe_instructions VALUES 
(50, 1, 'Gemüse waschen und schneiden.'),
(50, 2, 'Tortilla erwärmen.'),
(50, 3, 'Mit Sauce bestreichen.'),
(50, 4, 'Gemüse darauf verteilen.'),
(50, 5, 'Fest zusammenrollen.');