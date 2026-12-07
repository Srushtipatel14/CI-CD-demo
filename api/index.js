import { handleRequest } from '../src/app.js';

export default function handler(req, res) {
  try {
    return handleRequest(req, res);
  } catch (error) {
    console.error('Function error:', error);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: error?.message ?? 'Internal Server Error' }));
    }
  }
}
