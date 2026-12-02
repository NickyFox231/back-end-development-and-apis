import http from 'http';
import fs from 'fs';
import { WebSocketServer } from 'ws';

const PORT = 3001;


// 创建 http server
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    fs.readFile('./public/index.html', (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error loading index.html');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  }
});

// 创建 wss
const wss = new WebSocketServer({ server });

// 广播函数
function broadcast(wss, payload) {
  const msg = JSON.stringify(payload);
  wss.clients.forEach(client => {
    if (client.readyState === client.OPEN) {
      client.send(msg);
    }
  });
}

wss.on('connection', (socket, req) => {
  const url = new URL(req.url, "http://localhost");
  const username = url.searchParams.get("username");

  // 有人加入，广播系统消息
  broadcast(wss, {
    "type": "system",
    "text": `${username} joined`
  });

  // 收到聊天消息
  socket.on('message', (raw) => {
    const data = JSON.parse(raw);
    broadcast(wss, {
      type: 'chat',
      username: data.username,
      text: data.text
    });
  });

  // 用户离开
  socket.on('close', () => {
    broadcast(wss, {
      "type": "system",
      "text": `${username} left`
    });
  });
});

server.listen(PORT, () => {
  console.log("Chat server running at http://localhost:3001");
});