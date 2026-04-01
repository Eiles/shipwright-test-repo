# Shipwright Test Repo

A simple Express.js API for testing the Shipwright AI dev pipeline.

## Stack

- Node.js / TypeScript
- Express.js
- No database (in-memory for now)

## Project Structure

```
src/
  index.ts    — Express app entry point, starts server on port 3000
  routes.ts   — Route handlers
```

## Conventions

- Use TypeScript
- Keep endpoints RESTful
- Use `res.json()` for all responses
- Error responses: `{ error: string }`
- Success responses: `{ data: ... }`

## Running

```bash
npm install
npm run dev
```
