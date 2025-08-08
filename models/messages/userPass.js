const pool = require('../../DB Connection/messages/messages');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

const userModel = {
  async createUser(username, password) {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const query = `INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username`;
    const values = [username, hash];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async findUserByUsername(username) {
    const query = `SELECT * FROM users WHERE username = $1`;
    const values = [username];
    const result = await pool.query(query, values);
    return result.rows[0]; // أو undefined إذا لم يجد
  },

  async verifyPassword(username, password) {
    const user = await this.findUserByUsername(username);
    if (!user) return false;

    const match = await bcrypt.compare(password, user.password_hash);
    return match ? user : false;
  }
};

module.exports = userModel;