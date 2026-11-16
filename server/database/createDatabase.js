import db from "./connection.js";

const sql = `CREATE TABLE IF NOT EXISTS users (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	username TEXT UNIQUE NOT NULL,
	email TEXT UNIQUE NOT NULL ,
	role TEXT NOT NULL DEFAULT 'user',
	password_hash TEXT NOT NULL,
	created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`;

db.exec(sql);

console.log("Users table created");
