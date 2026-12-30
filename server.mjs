import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pipeline } from 'node:stream'

const root = fileURLToPath(new URL('./public/', import.meta.url))
const port = Number(process.env.PORT || 5173)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg'
}

createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    return res.writeHead(405, { Allow: 'GET, HEAD' }).end()
  }
  let file, stat
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    file = resolve(root, path === '/' ? 'index.html' : '.' + path)
    if (file.startsWith(root) && !file.slice(root.length).includes(':')) {
      stat = statSync(file, { throwIfNoEntry: false })
    }
  } catch {
    return res.writeHead(400).end()
  }
  if (!stat?.isFile()) return res.writeHead(404).end()

  // Support browser seeking and metadata requests for the local videos.
  const size = stat.size
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
  let start = 0, end = size - 1
  if (range) {
    start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]))
    if (range[1] && range[2]) end = Math.min(Number(range[2]), end)
    if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
    res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
  }
  res.writeHead(range ? 206 : 200, {
    'Content-Type': types[extname(file)] || 'application/octet-stream',
    'Content-Length': end - start + 1,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-cache'
  })
  if (req.method === 'HEAD' || !size) return res.end()
  pipeline(createReadStream(file, { start, end }), res, err => {
    if (err && err.code !== 'ERR_STREAM_PREMATURE_CLOSE') console.error(err)
  })
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`))
