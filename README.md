# CSE343 Lab 10

Express + MongoDB API in `server/`, React client in `client/`, CI in `.github/workflows/ci.yml`.

Run every command from this folder unless a step says otherwise. Start Docker Desktop first.

## 1. Run the backend in Docker

```
docker build -t first-time ./server
docker run --rm -p 5000:5000 first-time
```

Open http://localhost:5000/api/health. You should see `{"status":"ok"}`. `/api/todos` returns 503 here because there is no database yet. Press Ctrl+C to stop.

## 2. Add MongoDB with Compose

```
docker compose up --build
```

Open http://localhost:5000/api/todos. You should see `[]`. Stop it with Ctrl+C, then `docker compose down`.

To try the client as well, in a second terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## 3. Environment variables

`server/server.js` reads `PORT` and `MONGO_URI`. `server/app.js` reads `CLIENT_URL` for CORS. Compose sets all three locally, and Railway's Variables tab sets them in the cloud.

## 4. Push and deploy to Railway

Create an empty GitHub repo, then:

```
git init -b main
git add .
git commit -m "Add lab 10 app"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

1. On railway.com: New Project, Deploy from GitHub repo, select the repo.
2. Service Settings: set Root Directory to `/server`. The first build may fail before this is set.
3. On the canvas: + New, Database, MongoDB.
4. Backend service, Variables: add `MONGO_URI` with the value `${{MongoDB.MONGO_URL}}`. The name before the dot must match the database service's name.
5. Deploy the change.
6. Backend service, Settings, Networking: Generate Domain. If it asks for a port, use the one shown in the Deploy Logs (`Listening on ...`).
7. Open `https://YOUR-DOMAIN/api/health` and `https://YOUR-DOMAIN/api/todos`.

## 5. Turn on Wait for CI

1. Check that the push shows a green run in the GitHub Actions tab. Screenshot it.
2. Backend service, Settings: turn on Wait for CI.

## 6. Break the test, then fix it

In `server/app.test.js` change `toBe(200)` to `toBe(500)`, then:

```
git commit -am "Break the test on purpose"
git push
```

The Actions run goes red (screenshot it) and Railway skips the deployment. Change it back to `toBe(200)`, then:

```
git commit -am "Fix the test"
git push
```

## Bonus: deploy the client

1. On the canvas: + New, GitHub Repo, same repo, Root Directory `/client`.
2. Variables: `VITE_API_URL` = `https://YOUR-BACKEND-DOMAIN`. Set it before the build, and redeploy if you change it.
3. Generate a domain for the client.
4. Backend Variables: `CLIENT_URL` = `https://YOUR-CLIENT-DOMAIN`, with no slash at the end.

## Submit

- Railway URL
- Screenshot of one green Actions run
- Screenshot of one red Actions run
