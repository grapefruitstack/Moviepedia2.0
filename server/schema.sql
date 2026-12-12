-- Remove the existing table when resetting the database
DROP TABLE IF EXISTS movies;
-- Create the movies table
CREATE TABLE movies (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    score FLOAT NOT NULL,
    pic TEXT NOT NULL,
    ranking TEXT NOT NULL,
    syn TEXT NOT NULL
);
