import http from 'node:http';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

export function handleRequest(req, res) {
  const url = new URL(req.url ?? '/', `http://${req.headers?.host ?? 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/') {
    return sendJson(res, 200, {
      name: 'simple-node-app',
      message: 'Welcome to the simple Node.js application!',
      endpoints: ['GET /', 'GET /health', 'GET /api/greet?name=World']
    });
  }

  if (req.method === 'GET' && url.pathname === '/health') {
    return sendJson(res, 200, {
      status: 'ok v1.0.23',
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
  }

  if (req.method === 'GET' && url.pathname === '/api/greet') {
    const name = url.searchParams.get('name')?.trim() || 'World';
    return sendJson(res, 200, {
      message: `Hello, ${name}!`
    });
  }

  return sendJson(res, 404, { error: 'Not Found' });
}

export function createApp() {
  return http.createServer(handleRequest);
}

export default handleRequest;
