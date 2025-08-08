const pool = require('../../DB Connection/messages/messages');

exports.message = async (req, res) => {
    try {
      const result = await pool.query('SELECT * FROM messages ORDER BY timestamp ASC');
      res.json(result.rows);
    } catch (err) {
      console.error('Error fetching messages:', err);
      res.status(500).send('Server error');
    }
  };