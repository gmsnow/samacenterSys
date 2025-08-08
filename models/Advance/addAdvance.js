const pool = require('../../DB Connection/Advance/advanceConnection')
exports.addAdvances = async (data) => {
    const { fullName, dept, amountNUM, amountNotNum, date, time } = data;

    try {
      await pool.query(
        `INSERT INTO advances (full_name, dept, amount_numeric, amount_text, advance_date, advance_time)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [fullName, dept, amountNUM, amountNotNum, date, time]
      );
  
      return true;  // نجاح الإدخال
    } catch (error) {
      console.error('Error saving advance:', error);
      return false;
    }
  };