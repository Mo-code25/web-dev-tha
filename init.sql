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
INSERT INTO recipes (title, description, image_path, servings, prep_time, cook_time) VALUES
('Spaghetti Bolognese', 'Ein italienischer Klassiker.', 'uploads/spaghetti.webp', 4, 15, 30),
('Chicken Stir Fry', 'Schnelles asiatisches Gericht mit Hähnchen und Gemüse.', 'uploads/stirfry.jpg', 2, 10, 15),
('Pancakes', 'Leckere Frühstückspfannkuchen.', 'uploads/pancakes.jpg', 4, 10, 10),
('Vegetable Curry', 'Würziges vegetarisches Curry.', 'uploads/curry.jpg', 3, 20, 25),
('Fried Rice', 'Gebratener Reis mit Gemüse und Ei.', 'uploads/friedrice.jpg', 2, 10, 15),
('Chocolate Chip Cookies', 'Klassische Schokoladenkekse', 'uploads/cookies.jpg', 24, 15, 12),
('Banana Pancakes', 'Gesunde Bananenpfannkuchen', 'uploads/banana_pancakes.jpg', 3, 10, 15),
('Apple Cinnamon Muffins', 'Würzige Apfel-Zimt-Muffins', 'uploads/muffins.jpg', 12, 20, 25),
('French Toast', 'Klassischer French Toast', 'uploads/french_toast.jpg', 4, 10, 8),
('Honey Yogurt Bowl', 'Gesunde Joghurt-Bowl', 'uploads/yogurt_bowl.jpg', 1, 5, 0),
('Scrambled Eggs', 'Cremiges Rührei', 'uploads/scrambled_eggs.jpg', 2, 5, 8),
('Omelette', 'Klassisches Omelette', 'uploads/omelette.jpg', 1, 5, 10),
('Waffles', 'Knusprige Waffeln', 'uploads/waffles.jpg', 4, 10, 15),
('Smoothie Bowl', 'Fruchtige Smoothie Bowl', 'uploads/smoothie_bowl.jpg', 1, 10, 0),
('Granola', 'Hausgemachtes Granola', 'uploads/granola.jpg', 8, 10, 30),
('Caesar Salad', 'Klassischer Caesar Salat', 'uploads/caesar_salad.jpg', 2, 15, 0),
('Caprese Salad', 'Italienischer Caprese Salat', 'uploads/caprese.jpg', 2, 10, 0),
('Grilled Cheese Sandwich', 'Gegrilltes Käse-Sandwich', 'uploads/grilled_cheese.jpg', 1, 5, 8),
('Club Sandwich', 'Dreischichtiges Club Sandwich', 'uploads/club_sandwich.jpg', 1, 15, 0),
('Tuna Salad', 'Frischer Thunfischsalat', 'uploads/tuna_salad.jpg', 2, 10, 0),
('Vegetable Soup', 'Herzhafte Gemüsesuppe', 'uploads/vegetable_soup.jpg', 4, 15, 30),
('Tomato Soup', 'Cremige Tomatensuppe', 'uploads/tomato_soup.jpg', 3, 10, 25),
('Pasta Salad', 'Bunter Nudelsalat', 'uploads/pasta_salad.jpg', 4, 20, 10),
('Quinoa Bowl', 'Gesunde Quinoa Bowl', 'uploads/quinoa_bowl.jpg', 2, 15, 20),
('Avocado Toast', 'Cremiger Avocado Toast', 'uploads/avocado_toast.jpg', 1, 5, 0),
('Grilled Salmon', 'Gegrillter Lachs mit Kräutern', 'uploads/grilled_salmon.jpg', 2, 10, 15),
('Beef Stew', 'Herzhafter Rindergulasch', 'uploads/beef_stew.jpg', 6, 20, 120),
('Chicken Curry', 'Würziges Hähnchen-Curry', 'uploads/chicken_curry.jpg', 4, 15, 30),
('Fish Tacos', 'Mexikanische Fisch-Tacos', 'uploads/fish_tacos.jpg', 3, 20, 15),
('Beef Tacos', 'Klassische Rindfleisch-Tacos', 'uploads/beef_tacos.jpg', 4, 15, 20),
('Vegetable Stir Fry', 'Buntes Gemüse-Stir Fry', 'uploads/veg_stirfry.jpg', 3, 10, 12),
('Mushroom Risotto', 'Cremiges Pilzrisotto', 'uploads/risotto.jpg', 4, 30, 25),
('Baked Potato', 'Ofenkartoffel mit Toppings', 'uploads/baked_potato.jpg', 1, 5, 60),
('Meatballs', 'Schwedische Fleischbällchen', 'uploads/meatballs.jpg', 4, 20, 25),
('Lasagna', 'Klassische Lasagne', 'uploads/lasagna.jpg', 8, 45, 60),
('Sushi Rolls', 'Hausgemachte Sushi Rollen', 'uploads/sushi.jpg', 4, 45, 0),
('Pad Thai', 'Thailändisches Pad Thai', 'uploads/pad_thai.jpg', 2, 15, 10),
('Pizza Margherita', 'Klassische Pizza Margherita', 'uploads/pizza.jpg', 2, 20, 15),
('Ramen', 'Japanische Ramen-Suppe', 'uploads/ramen.jpg', 2, 30, 20),
('Falafel', 'Knusprige Falafel-Bällchen', 'uploads/falafel.jpg', 4, 25, 15),
('Greek Salad', 'Traditioneller griechischer Salat', 'uploads/greek_salad.jpg', 3, 15, 0),
('Chicken Tikka Masala', 'Indisches Chicken Tikka Masala', 'uploads/tikka_masala.jpg', 4, 20, 30),
('Bibimbap', 'Koreanische Bibimbap-Bowl', 'uploads/bibimbap.jpg', 2, 30, 15),
('Paella', 'Spanische Paella', 'uploads/paella.jpg', 6, 25, 35),
('Pho', 'Vietnamesische Pho-Suppe', 'uploads/pho.jpg', 2, 40, 30),
('Quesadilla', 'Käse-Quesadilla', 'uploads/quesadilla.jpg', 2, 5, 8),
('Instant Noodles Upgrade', 'Aufgepeppte Instant-Nudeln', 'uploads/instant_noodles.jpg', 1, 5, 5),
('Egg Fried Rice', 'Einfacher Eier-Bratreis', 'uploads/egg_fried_rice.jpg', 2, 8, 10),
('Grilled Chicken', 'Gegrilltes Hähnchen', 'uploads/grilled_chicken.jpg', 3, 10, 20),
('Vegetable Wrap', 'Gesunder Gemüse-Wrap', 'uploads/veggie_wrap.jpg', 1, 10, 0);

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
