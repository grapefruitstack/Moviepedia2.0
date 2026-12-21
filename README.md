# Moviepedia
Moviepedia is a web application that shows movie details including posters, ratings, ranks, genres, and synopsis information from the Rotton Tomatoes' "Bad Movies: The 100 Worst Movies of All Time" and general site. 

## Technology 
- React, manages the frontend of user interface.
- Vite, manages the frontend development.
- Node.js, manages the backend.
- Express, REST API that handles frontend request.
- SQLite, Stores movie information in a database.

Frontend interacts with the backend with API requests.

## Database Rational
Moviepedia uses SQLite to store movie information. The data has one table, movies, and it stores the movie's ID, name, image url, genres, release year, and star rating. Relational databases allow information to be structured consistently and primary keys makes sure every movie has a unique identifier. Also NOT NULL makes sure that important information can't be empty.

I had to store genres as text rather than having a whole other genres table. As the site is now, it's easier to maintain because of how few genres and movies we have listed so far. In the future, because I want to add more movies with a web scraper, I'd like to make a separate table to get more genre-specific information more conveniently and also allow for more flexibility. 

SQLite was used because it's suitable for local development, as well as light on the computer. If this project were moved to a greater production, I would instead use MySQL since all the information would transfer smoothly. 

## Testing-Strategy 
Testing was performed with my project partner. We verified through downloading each other's github branches and testing that the program worked properly. Manual testing was a appropriate because the workflow required a back and forth. There were constant changes going on separate from one another. 

## Setup and Installation
- in root directory, npm install
- in a server directory, npm install
- in server directory, node  reset.js
- in server directory, node seed.js
- in server directory, node server.js 
- in a second terminal, go to root folder, npm run dev
- open url, usually at http://localhost:5173

## Limitations and Trade-offs
- Database is SQLite, which is suitable only locally rather than publically. Will have to switch to a different database if the project expands, but right now it's a small project,
- Application doesn't have much for security.

## Lessons Learned
Moviepedia and Storio were experiences that helped me much better understand web development and learn how the different technologies work together. 

With Storio, I built a interactive web application with HTML, Javascript, and CSS. These were some of my first time using these - Javascript wasn't new to me, but having it work and interact with HTML was. And I also learned how to connect all that work with Express. 

With Moviepedia, a lot of what I learned was troubleshooting and trial and error. I had to learn someone else's code, the mistakes they made, and how to fix them. I learned about SQLite and the importance of keeping a database. Organization was gravely important and learning how everything communication so I'd know how it worked.

Overall, these projects helped me understand the complexities of web development. 
