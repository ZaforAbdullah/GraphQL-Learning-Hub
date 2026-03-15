# Quick Start

## Running with Docker

The easiest way — runs frontend, backend, and networking in one command.

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- GraphQL Playground: http://localhost:4000/graphql

```bash
# Stop
docker-compose down

# Rebuild one service
docker-compose build backend

# View logs
docker-compose logs -f
```

---

## Running locally

You'll need Node.js 18+. Open two terminals.

**Terminal 1 — backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — frontend:**
```bash
cd frontend
npm install
npm run dev
```

Or from the root:
```bash
npm run install:all
npm run dev
```

---

## What to explore first

1. **Users page** (`/users`) — basic queries with nested data
2. **Posts page** (`/posts`) — create a post, watch optimistic UI kick in before the server responds
3. **Subscriptions page** (`/subscriptions`) — open in two tabs, create a post in one and watch it appear in the other
4. **Search page** (`/search`) — try "graphql" or "alice" to see union types with inline fragments

---

## Queries to try in the Playground

Open http://localhost:4000/graphql and paste any of these.

**Get a user with their posts:**
```graphql
query {
  user(id: "1") {
    username
    email
    posts {
      title
      likes
    }
  }
}
```

**Create a post:**
```graphql
mutation {
  createPost(input: {
    title: "My First GraphQL Post"
    content: "This is amazing!"
    tags: ["graphql", "learning"]
    authorId: "1"
    status: PUBLISHED
  }) {
    id
    title
  }
}
```

**Subscribe to new posts** (open in a second browser tab, then create a post):
```graphql
subscription {
  postCreated {
    id
    title
    author { username }
  }
}
```

---

## Troubleshooting

**Port already in use:**
```bash
lsof -i :3000   # find what's using frontend port
lsof -i :4000   # find what's using backend port
kill -9 <PID>
```

**Docker issues:**
```bash
docker-compose down -v
docker-compose up --build
```

**Module not found:**
```bash
rm -rf backend/node_modules frontend/node_modules
npm run install:all
```
