// server.js
const express = require('express');
const path = require('path');
const http = require('http');
const app = express();
const port = 1337;

const server = http.createServer(app);

// تحليل البيانات
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// إعدادات EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const indexRouter = require('./routes/routes');
app.use('/', indexRouter);

// ✅ هذا هو المهم: تشغيل WebSocket
const setupWebSocket = require('./models/messages/ws.server');
setupWebSocket(server);

// ✅ لا تستخدم app.listen
server.listen(port, () => {
  console.log(`✅ Server and WebSocket running at http://localhost:${port}`);
});
