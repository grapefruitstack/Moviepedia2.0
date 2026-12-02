import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('movies.db');

// Retrieve rows from the database
export function rows(sql, ...params) {
    return db.prepare(sql).all(...params);
}

// Execute INSERT, UPDATE, and DELETE statements
export function run(sql, ...params) {
    return db.prepare(sql).run(...params);
}

export default db;
