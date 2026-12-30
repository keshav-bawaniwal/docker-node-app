const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

// Start the app on a free port, run the check, then stop it.
async function withServer(check) {
  const server = createApp({ user: 'demo', password: 'test-only' });
  await new Promise((resolve) => server.listen(0, resolve));
  try {
    await check(`http://localhost:${server.address().port}`);
  } finally {
    server.close();
  }
}

const basic = (text) => ({ Authorization: 'Basic ' + Buffer.from(text).toString('base64') });

test('health check returns 200', () =>
  withServer(async (url) => {
    assert.strictEqual((await fetch(`${url}/health`)).status, 200);
  }));

test('secret page is blocked without a login', () =>
  withServer(async (url) => {
    assert.strictEqual((await fetch(`${url}/secret`)).status, 401);
  }));

test('secret page is blocked with a wrong password', () =>
  withServer(async (url) => {
    const res = await fetch(`${url}/secret`, { headers: basic('demo:wrong') });
    assert.strictEqual(res.status, 401);
  }));

test('secret page opens with the correct login', () =>
  withServer(async (url) => {
    const res = await fetch(`${url}/secret`, { headers: basic('demo:test-only') });
    assert.strictEqual(res.status, 200);
  }));

test('unknown page returns 404', () =>
  withServer(async (url) => {
    assert.strictEqual((await fetch(`${url}/nothing`)).status, 404);
  }));
