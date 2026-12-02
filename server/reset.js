import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const db = new DatabaseSync('movies.db');

const schema = readFileSync('./schema.sql', 'utf8');

db.exec(schema);

console.log('Database reset successfully!');

db.close();
