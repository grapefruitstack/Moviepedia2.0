
import express from "express";
import { rows, run } from "./db.js";

const app = express();
app.use(express.json());

// GET: Retrieve all movies
app.get("/api/Movies", (req, res) => {
    const movies = rows("SELECT * FROM movies");

    // Convert genres back into JavaScript arrays
    const formattedMovies = movies.map(movie => ({
        ...movie,
        genres: JSON.parse(movie.genres)
    }));

    res.status(200).json(formattedMovies);
});

// GET: Retrieve one movie by ID
app.get("/api/Movies/:id", (req, res) => {
    const movie = rows(
        "SELECT * FROM movies WHERE id = ?",
        Number(req.params.id)
    )[0];

    if (!movie) {
        return res.status(404).json({
            error: {
                code: "NOT_FOUND",
                message: `No movie with id ${req.params.id}`
            }
        });
    }

    res.status(200).json({
        ...movie,
        genres: JSON.parse(movie.genres)
    });
});

// POST: Add a new movie
app.post("/api/Movies", (req, res) => {
    const { name, image, genres, year, rating } = req.body;

    if (!name || !image || !Array.isArray(genres) ||
        !Number.isInteger(year) || !rating) {
        return res.status(400).json({
            error: "Invalid movie information"
        });
    }

    const result = run(
        `INSERT INTO movies (name, image, genres, year, rating)
         VALUES (?, ?, ?, ?, ?)`,
        name,
        image,
        JSON.stringify(genres),
        year,
        rating
    );

    res.status(201).json({
        id: Number(result.lastInsertRowid),
        name,
        image,
        genres,
        year,
        rating
    });
});

// PUT: Update an existing movie
app.put("/api/Movies/:id", (req, res) => {
    const { name, image, genres, year, rating } = req.body;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 ||
        !name || !image || !Array.isArray(genres) ||
        !Number.isInteger(year) || !rating) {
        return res.status(400).json({
            error: "Invalid movie information"
        });
    }

    const result = run(
        `UPDATE movies
         SET name = ?, image = ?, genres = ?, year = ?, rating = ?
         WHERE id = ?`,
        name,
        image,
        JSON.stringify(genres),
        year,
        rating,
        id
    );

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Movie not found"
        });
    }

    res.status(200).json({
        id, name, image, genres, year, rating
    });
});

// DELETE: Remove a movie
app.delete("/api/Movies/:id", (req, res) => {
    const result = run(
        "DELETE FROM movies WHERE id = ?",
        Number(req.params.id)
    );

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Movie not found"
        });
    }

    res.status(200).json({
        message: "Movie deleted successfully"
    });
});

app.listen(3001, () => {
    console.log("API running at http://localhost:3001");
});
