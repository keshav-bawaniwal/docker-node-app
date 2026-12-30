const http = require('node:http');

// Check the "Authorization: Basic ..." header against the expected login.
function isAuthorised(header, user, password) {
  const expected = 'Basic ' + Buffer.from(`${user}:${password}`).toString('base64');
  return header === expected;
}

function createApp({ user, password }) {
  return http.createServer((req, res) => {
    const send = (status, body, headers = {}) => {
      res.writeHead(status, { 'Content-Type': 'application/json', ...headers });
      res.end(JSON.stringify(body));
    };

    if (req.url === '/') {
      return send(200, { message: 'Hello from Docker' });
    }
    if (req.url === '/health') {
      return send(200, { status: 'ok' });
    }
    if (req.url === '/secret') {
      if (!isAuthorised(req.headers.authorization, user, password)) {
        return send(401, { error: 'Login required' }, { 'WWW-Authenticate': 'Basic' });
      }
      return send(200, { message: 'You are logged in' });
    }
    return send(404, { error: 'Not found' });
  });
}

module.exports = { createApp };
