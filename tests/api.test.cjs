const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/server/app');

let server;
let baseUrl;

before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
    server.closeIdleConnections();
  });
});

test('health endpoint returns JSON and service identity', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const data = await response.json();
  assert.equal(data.status, 'ok');
  assert.equal(data.service, 'SafePoint-KBB');
});

test('unknown API endpoints return JSON 404 instead of the HTML page', async () => {
  const response = await fetch(`${baseUrl}/api/not-an-endpoint`);
  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.equal((await response.json()).error, 'API endpoint not found.');
});

test('missing street parameters are rejected before contacting an upstream service', async () => {
  const response = await fetch(`${baseUrl}/api/street-location`);
  assert.equal(response.status, 400);
});

test('homepage still serves HTML', async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
});
