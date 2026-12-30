const { createApp } = require('./app');

const port = process.env.PORT || 3000;
const user = process.env.APP_USER;
const password = process.env.APP_PASSWORD;

if (!user || !password) {
  console.error('Please set APP_USER and APP_PASSWORD');
  process.exit(1);
}

const server = createApp({ user, password }).listen(port, () => {
  console.log(`Server running on port ${port}`);
});

// "docker stop" sends SIGTERM. Close the server cleanly when that happens.
process.on('SIGTERM', () => server.close(() => process.exit(0)));
