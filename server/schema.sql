-- Remove the existing table when resetting the database
DROP TABLE IF EXISTS movies;
-- Create the movies table
CREATE TABLE movies (
    id INTEGER PRIMARY KEY,
    Title TEXT NOT NULL,
    Score FLOAT NOT NULL,
    Ranking TEXT NOT NULL,
    Pic TEXT NOT NULL,
    Syn TEXT NOT NULL,
    URL TEXT NOT NULL,
    Director TEXT NOT NULL,
    Distributor TEXT NOT NULL,
    Genres TEXT NOT NULL,
    FullSyn TEXT NOT NULL
);
