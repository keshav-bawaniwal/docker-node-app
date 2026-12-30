# Small official Node.js image
FROM node:24-alpine

WORKDIR /app

# Copy only what the app needs to run
COPY package.json ./
COPY src ./src

# Do not run the app as the root user
USER node

EXPOSE 3000

# Docker calls /health to check that the app is alive
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/health || exit 1

CMD ["node", "src/server.js"]
