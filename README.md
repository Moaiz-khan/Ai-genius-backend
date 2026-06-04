# AI-Genius Auth Subsystem

This is a stateless authentication and authorization subsystem built with Node.js, Express, and JSON Web Tokens.

## Features
- In-memory mock database seeded with `Admin`, `Premium_User`, and `Free_User` roles.
- JWT-based short-lived Access Tokens.
- `httpOnly` secure Refresh Tokens.
- RBAC middleware (`protect`, `restrictTo`) for securing routes.

## Screenshots
Please check the `assets/` folder for screenshots detailing the Postman execution steps and system behavior.

## Installation and Setup
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Rename `.env.example` to `.env` and adjust the variables.
4. Run `npm start` or `node app.js` to start the server.
