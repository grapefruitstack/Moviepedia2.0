## SETUP
- npm install in project folder.
- in server directory, run npm install. 
- in server directory, create  reset.js
- in server directory, create seed.js with movie records.
- in server directory, run node server.js 
- in a second terminal, go to project folder and npm run dev. 

## Database Rational
Moviepedia uses SQLite to store movie information. The data has one table, movies, and it stores the movie's ID, name, image url, genres, release year, and star rating. Relational databases allow information to be structures consistently and primary keys makes sure every movie has a unqiue identifier. Also NOT NULL makes sure that important information can't be empty.

I had to store genres as text rather than having a whole other genres table. As the site is now, it's easier to maintain because of how few genres and movies we have listed so far. In the future, because I want to add more movies with a web scraper, I'd like to make a separate table to get more genre-specific information more conventiently and also allow for more flexibility. 

SQLite was used because it's suitable for local development, as well as light on the computer. If this project were moved to a greater production, I would instead use MySQL since all the information would transfer smoothly. 
