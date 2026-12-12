import { rows, run } from "./db.js";
import db from './db.js';
import express from "express";

const app = express();
app.use(express.json());

// GET: Retrieve all movies
app.get("/api/Movies", (req, res) => {
    const movies = rows("SELECT * FROM movies");

    // Convert synops back into JavaScript arrays
    const formattedMovies = movies.map(movie => ({
        ...movie,
        synops: JSON.parse(movie.synops)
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
        synops: JSON.parse(movie.synops)
    });
});
// POST: Add a new movie
app.post("/api/Movies", (req, res) => {
    const { Title, Score, Ranking, Pic, Syn } = req.body;

    if (!title || !pic || !Array.isArray(synops) ||
        !Number.isInteger(ranking) || !score) {
        return res.status(400).json({
            error: "Invalid movie information"
        });
    }

    const result = run(
        `INSERT INTO movies (Title, Score, Ranking, Pic, Syn)
         VALUES (?, ?, ?, ?, ?)`,
        title,
        pic,
        JSON.stringify(synops),
        ranking,
        score
    );

    res.status(201).json({
        id: Number(result.lastInsertRowid),
        title,
        pic,
        synops,
        ranking,
        score
    });
});

// PUT: Update an existing movie
app.put("/api/Movies/:id", (req, res) => {
    const { Title, Score, Ranking, Pic, Syn } = req.body;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 ||
        !title || !pic || !Array.isArray(synops) ||
        !Number.isInteger(ranking) || !score) {
        return res.status(400).json({
            error: "Invalid movie information"
        });
    }

    const result = run(
        `UPDATE movies
         SET Title=? Score=? Ranking=? Pic=? Syn=?
         `,
        title,
        pic,
        JSON.stringify(synops),
        ranking,
        score,
    );

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Movie not found"
        });
    }

    res.status(200).json({
        id, title, pic, synops, ranking, score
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
