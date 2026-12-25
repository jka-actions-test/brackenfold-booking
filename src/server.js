import { createServer } from 'node:http';
import { openFile } from './files.js';
import { newPassword } from './password.js';

export const app = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://hotel.invalid');
  try {
    if (url.pathname === '/file') {
      const text = await openFile(url.searchParams.get('name') ?? '');
      return res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }).end(text);
    }
    if (url.pathname === '/password') {
      return res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ password: newPassword() }));
    }
    res.writeHead(404).end();
  } catch {
    res.writeHead(400, { 'content-type': 'text/plain' }).end('No such file.');
  }
});
