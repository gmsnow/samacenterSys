const WebSocket = require('ws');
const pool = require('../../DB Connection/messages/messages');

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ server });

  wss.on('connection', (ws) => {
    console.log('🔌 WebSocket client connected');

    ws.on('message', async (message) => {
      try {
        const data = JSON.parse(message);

        const insertQuery = `
          INSERT INTO messages (sender, text)
          VALUES ($1, $2)
          RETURNING *;
        `;
        const values = [data.sender, data.text]; // ✅ استخدم sender بدل from

        const result = await pool.query(insertQuery, values);
        const savedMessage = result.rows[0];

        // بث الرسالة لجميع العملاء
        wss.clients.forEach(client => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(savedMessage));
          }
        });
      } catch (err) {
        console.error('❌ WebSocket error:', err);
      }
    });
  });
}

module.exports = setupWebSocket;
