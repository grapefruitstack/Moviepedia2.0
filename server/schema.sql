-- Remove the existing table when resetting the database
DROP TABLE IF EXISTS movies;

-- Create the movies table
CREATE TABLE movies (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    image TEXT NOT NULL,
    genres TEXT NOT NULL,
    year INTEGER NOT NULL,
    rating TEXT NOT NULL
);
