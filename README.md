# abtalks-redesign
## AB TALKS Redesign
Hackathon project 

# ABTalks

Learn by doing. Practice like it's the real thing.

## Project structure

```
index.html
dashboard.html
challenge.html
script.js
style.css
server/
  index.js
  package.json
  package-lock.json
  node_modules/
```

## Running the frontend

Open `index.html` directly in a browser, or use VS Code's Live Server extension.
The frontend works fully on its own (challenge data + progress are stored
locally), with or without the backend running.

## Running the backend

```
cd server
node index.js
```

You should see:

```
✅ ABTalks API is running at http://localhost:3000
```

**Backend URL:** `http://localhost:3000`

## Available API endpoints

| Method | Endpoint                 | Description                                   |
|--------|---------------------------|------------------------------------------------|
| GET    | `/api/health`             | Health check — confirms the API is running     |
| GET    | `/api/challenges`         | Returns all challenges                         |
| GET    | `/api/challenges/:id`     | Returns one challenge by id, or 404 if missing |

Example:

```
GET http://localhost:3000/api/challenges/two-pointer
```

```json
{
  "success": true,
  "data": {
    "id": "two-pointer",
    "title": "Two-Pointer Fundamentals",
    "difficulty": "Easy",
    "difficultyClass": "tag-easy",
    "category": "DSA",
    "time": 15,
    "description": "...",
    "instructions": "...",
    "inputType": "code",
    "inputLabel": "Your solution (pseudocode or code)"
  }
}
```

## Frontend ↔ backend behavior

`challenge.html` tries to fetch challenge data from the backend
(`/api/challenges/:id`) first. If the backend isn't running, or the
request fails for any reason, it automatically falls back to the local
`CHALLENGES` object in `script.js` — so the app keeps working even with
the server off.

Progress (completed challenges) is still tracked entirely in the
browser's `localStorage` and does not depend on the backend at this stage.