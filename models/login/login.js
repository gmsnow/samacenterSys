const pool = require('../../DB Connection/login/login');
exports.findUserByName = async (name) => {
    const query = 'SELECT * FROM users WHERE name = $1';
    const result = await pool.query(query, [name]);
    return result.rows[0];
  };
  
//   exports.comparePassword = async (plainPassword, hashedPassword) => {
//     return bcrypt.compare(plainPassword, hashedPassword);
//   };