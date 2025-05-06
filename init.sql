CREATE DATABASE recipes;

\c recipes

CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL
);

INSERT INTO recipes (title, ingredients, instructions)
VALUES ('Pasta', 'Noodles, Tomato Sauce', 'Boil pasta and add sauce');