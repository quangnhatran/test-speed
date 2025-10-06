const express = require('express');
const app = express();
const port = 3000;

// Middleware đọc raw data (để test upload)
app.use(express.raw({ type: '*/*', limit: '200mb' }));

// Endpoint ping
app.get('/ping', (req, res) => {
  res.send('pong');
});

// Endpoint download (gửi file 10MB)
app.get('/download', (req, res) => {
  const size = 10 * 1024 * 1024; // 10MB
  const buffer = Buffer.alloc(size, 0);
  res.setHeader('Content-Type', 'application/octet-stream');
  res.send(buffer);
});

// Endpoint upload
app.post('/upload', (req, res) => {
  req.on('data', () => {});
  req.on('end', () => res.send('ok'));
});

// Static web
app.use(express.static('.'));

app.listen(port, () => console.log(`Server đang chạy tại http://localhost:${port}`));
