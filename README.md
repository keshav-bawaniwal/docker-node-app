# Docker Node App

[![CI](https://github.com/keshav-bawaniwal/docker-node-app/actions/workflows/ci.yml/badge.svg)](https://github.com/keshav-bawaniwal/docker-node-app/actions/workflows/ci.yml)

A small Node.js web app that I use to practise Docker and GitHub Actions.

## What it does

| Address | What you get |
|---|---|
| `/` | A hello message |
| `/health` | `{"status":"ok"}`, used to check the app is alive |
| `/secret` | Needs a username and password (Basic Authentication) |

## Technologies

Node.js (no external libraries), Docker, GitHub Actions.

## Run it with Docker

You need [Docker](https://docs.docker.com/get-docker/) installed and running. Commands are written for Bash (Git Bash on Windows).

```bash
git clone https://github.com/keshav-bawaniwal/docker-node-app.git
cd docker-node-app
cp .env.example .env          # then edit .env and set your own password
docker build -t docker-node-app .
docker run -d --name app -p 3000:3000 --env-file .env docker-node-app
```

Try it (use the values from your `.env`):

```bash
curl http://localhost:3000/health
curl -u demo:change-me http://localhost:3000/secret
```

Stop and remove it:

```bash
docker stop app
docker rm app
```

## Run the tests

With Node.js 22 or newer:

```bash
npm test
```

## Files

| File | Purpose |
|---|---|
| `src/app.js` | The routes and the login check |
| `src/server.js` | Reads settings and starts the app |
| `test/app.test.js` | Automated tests |
| `package.json` | Project name and the `start` and `test` commands |
| `Dockerfile` | Steps to build the image |
| `.dockerignore` | Files that are not sent to Docker |
| `.env.example` | Example settings. The real `.env` is never committed |
| `.gitignore`, `.gitattributes` | Git settings |
| `.github/workflows/ci.yml` | The pipeline |

## How the pipeline works

On every push to `main` and every pull request:

1. Run the tests.
2. Only if they pass, build the Docker image.
3. Start a container and call `/health`.

It does not deploy the app anywhere yet.

## Problems you might see

- **`port is already allocated`**: something else uses port 3000. Use `-p 3001:3000`.
- **Container stops at once**: run `docker logs app`. Usually `APP_USER` or `APP_PASSWORD` is missing.
- **`name "/app" is already in use`**: run `docker rm -f app`.

## Interview questions

**What is the difference between an image and a container?**
An image is a packaged copy of the app and what it needs. A container is a running instance of that image.

**Why do you pass the password as an environment variable?**
So it is not written in the code or stored in the image.

**Is Basic Authentication secure?**
Only over HTTPS. The username and password are encoded, not encrypted. This project is for learning and runs on plain HTTP.

**Why `USER node` in the Dockerfile?**
If someone breaks into the app, they do not get root access inside the container.

**What does `-p 3000:3000` mean?**
Port 3000 on my computer is connected to port 3000 in the container.

## Ideas to improve

- Publish the image to GitHub Container Registry.
- Deploy it to a Linux server.
- Add HTTPS with a reverse proxy.
