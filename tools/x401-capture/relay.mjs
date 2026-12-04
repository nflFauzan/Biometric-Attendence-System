#!/usr/bin/env node
// Relay HTTP -> HTTPS untuk menghubungkan mesin uji Solution X401 (kabel LAN, HTTP)
// ke backend production (HTTPS di Render).
//
// Jalankan:
//   node tools/x401-capture/relay.mjs
//   node tools/x401-capture/relay.mjs --port 8888 --target https://biometric-attendence-system-aicx.onrender.com

import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';

const args = process.argv.slice(2);
function getArg(name, fallback) {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const port = Number(getArg('--port', '8888'));
const targetBase = getArg('--target', 'https://biometric-attendence-system-aicx.onrender.com').replace(/\/+$/, '');
const timeoutMs = Number(getArg('--timeout', '60000'));

const ALLOWED_PREFIXES = ['/iclock/', '/device/'];

function formatTime() {
  return new Date().toLocaleTimeString('id-ID', { hour12: false });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

const server = createServer(async (req, res) => {
  const started = Date.now();
  const rawUrl = req.url || '/';

  if (!ALLOWED_PREFIXES.some((prefix) => rawUrl.startsWith(prefix))) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
    return;
  }

  let body;
  try {
    body = await readBody(req);
  } catch (err) {
    console.error(`[${formatTime()}] Gagal membaca request dari mesin:`, err.message);
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('BAD REQUEST');
    return;
  }

  const upstreamUrl = `${targetBase}${rawUrl}`;
  const headers = {};
  if (req.headers['content-type']) {
    headers['content-type'] = req.headers['content-type'];
  }
  if (req.headers['user-agent']) {
    headers['user-agent'] = req.headers['user-agent'];
  }
  if (req.socket.remoteAddress) {
    headers['x-forwarded-for'] = req.socket.remoteAddress.replace(/^::ffff:/, '');
  }

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      method: req.method,
      headers,
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
      signal: AbortSignal.timeout(timeoutMs),
    });

    const resBuffer = Buffer.from(await upstreamRes.arrayBuffer());
    const contentType = upstreamRes.headers.get('content-type') || 'text/plain';
    const elapsed = Date.now() - started;

    const preview = resBuffer.toString('utf8').replace(/\r?\n/g, ' | ').slice(0, 80);
    console.log(
      `[${formatTime()}] ${req.method} ${rawUrl} (${body.length} B) -> ${upstreamRes.status} (${elapsed} ms) : ${preview}`,
    );

    res.writeHead(upstreamRes.status, {
      'Content-Type': contentType,
      'Content-Length': resBuffer.length,
    });
    res.end(resBuffer);
  } catch (err) {
    const elapsed = Date.now() - started;
    console.error(`[${formatTime()}] ERROR ${req.method} ${rawUrl} (${elapsed} ms): ${err.message}`);
    // Balas 502 (bukan 200 OK) agar mesin X401 menyimpan scan dan mengirim ulang saat koneksi pulih.
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end('BAD GATEWAY');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log('='.repeat(68));
  console.log(`Relay X401 HTTP -> HTTPS aktif di port ${port}`);
  console.log(`Target production : ${targetBase}`);
  console.log('Alamat IP laptop  :');
  for (const [name, list] of Object.entries(networkInterfaces())) {
    for (const iface of list || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        console.log(`  - ${name}: http://${iface.address}:${port}`);
      }
    }
  }
  console.log('Menunggu koneksi dari mesin X401... (Ctrl+C untuk berhenti)');
  console.log('='.repeat(68));
});
