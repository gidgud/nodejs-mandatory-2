# Mandatory 02

A full-stack auth app with signup, login, logout, mailer, roles and sessions

## Features

- Sign up and get a welcome email
- Login and check profile
- Admin role panel

## Tech stack

- **Client:** Svelte, Vite, svelte-routing
- **Server:** Express, express-session, bcrypt
- **Database:** SQLite via better-sqlite3

## Setup

1. Install dependencies:

   ```sh
   cd server
   npm install
   cd ../client
   npm install
   ```

2. Create environment file:

   Copy `server/.env.example` to `server/.env` and fill in secrets

3. Create the database and the admin user (in `server/`)

   ```sh
   npm run create-database
   ```

**Warning:** This deletes all existing users

## Running

### Development

Run Development while coding, it needs two terminals running

1. Start the server (in `server/`):

   ```sh
   npm run start-dev
   ```

2. Start the client (in `client/`):

   ```sh
   npm run dev
   ```

3. Open http://localhost:5173

Vite forwards `/api` requests to the server port 8080 with a proxy, so the server must run on 8080

### Production

Run finished app: Express serves the static files, one server, one port

1. Build the client (in `client/`):

   ```sh
   npm run build
   ```

2. Start the server (in `server/`):

   ```sh
   npm start
   ```

3. Open http://localhost:8080

After changing client code, run `npm run build` again

## Admin login

Username = "admin", Email = "admin@email.com", Password: the ADMIN_PASSWORD you set in `server/.env`
