
import { rows, run } from './db.js';
import db from './db.js';

// Clear existing records so running the seed again
// doesn't create duplicates.
run("DELETE FROM movies");

const movies = [
  {
    id: 1,
    name: "Resident Evil 2026",
    image: "https://image.tmdb.org/t/p/original/i7UyjfPio0VFHB9rBUZSFyhOoM8.jpg",
    genres: ["Horror", "Science Fiction", "Adventure"],
    year: 2026,
    rating: "7.3/10"
  },
  {
    id: 2,
    name: "Obsesion",
    image: "https://image.tmdb.org/t/p/w1280/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg",
    genres: ["Horror", "Thriller"],
    year: 2023,
    rating: "8.2/10"
  },
  {
    id: 3,
    name: "Police Story 2",
    image: "https://image.tmdb.org/t/p/w1280/cZKuFo3nQbyRqGZtVmx3WsitJRB.jpg",
    genres: ["Thriller", "Action", "Crime"],
    year: 1988,
    rating: "7.0/10"
  },
  {
    id: 4,
    name: "Thor",
    image: "https://image.tmdb.org/t/p/w1280/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg",
    genres: ["Action", "Thriller", "Fantasy"],
    year: 2011,
    rating: "6.8/10"
  },
  {
    id: 5,
    name: "Wild Child",
    image: "https://image.tmdb.org/t/p/w1280/xwbFEPubG4wroLDZdmTWRGNnnWf.jpg",
    genres: ["Comedy", "Family"],
    year: 2008,
    rating: "6.8/10"
  },
  {
    id: 6,
    name: "Mr. Woodcock",
    image: "https://image.tmdb.org/t/p/w1280/wWQC7Zc4I4RKjiOb8L1GVvqkrlA.jpg",
    genres: ["Comedy", "Romance"],
    year: 2007,
    rating: "5.1/10"
  },
  {
    id: 7,
    name: "Scary Movie 2",
    image: "https://image.tmdb.org/t/p/w1280/7Eb1JWK0Cb0rbfsYjwfc9g0PbQH.jpg",
    genres: ["Comedy", "Horror"],
    year: 2001,
    rating: "5.9/10"
  },
  {
    id: 8,
    name: "Transcendence",
    image: "https://image.tmdb.org/t/p/w1280/i3JqPtiJWnidaif3UA2K2Eng0hp.jpg",
    genres: ["Thriller", "Science Fiction"],
    year: 2014,
    rating: "6.1/10"
  },
  {
    id: 9,
    name: "Goosebumps 2: Haunted Halloween",
    image: "https://image.tmdb.org/t/p/w1280/t2wy38iiMpB8WsgJi3lYeDnGh2H.jpg",
    genres: ["Comedy", "Horror"],
    year: 2018,
    rating: "6.1/10"
  },
  {
    id: 10,
    name: "Pineapple Express",
    image: "https://image.tmdb.org/t/p/w1280/6E50WjeOYjDZg9HXgPjYdGtY2jG.jpg",
    genres: ["Action", "Crime"],
    year: 2008,
    rating: "6.6/10"
  }
];

for (const movie of movies) {
  run(
    `INSERT INTO movies (id, name, image, genres, year, rating)
     VALUES (?, ?, ?, ?, ?, ?)`,
    movie.id,
    movie.name,
    movie.image,
    JSON.stringify(movie.genres),
    movie.year,
    movie.rating
  );
}

console.log("Successfully added 10 movies!");

console.log(rows("SELECT id, name FROM movies"));

db.close();
