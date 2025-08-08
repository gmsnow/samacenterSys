const pool = require('../../DB Connection/Expenses/ExpensesConnection')
exports.getAllExpenses = async () => {
    try {
      const result = await pool.query(`
        SELECT id, expense_type, amount_numeric, amount_text, expense_date, notes
        FROM expenses
        ORDER BY expense_date DESC
      `);
      return result.rows;
    } catch (error) {
      console.error('Error fetching expenses:', error);
      throw error;
    }
  };


  exports.getExpenseById = async (id) => {
    try {
      const result = await pool.query(`
        SELECT id, expense_type, amount_numeric, amount_text, expense_date, notes
        FROM expenses
        WHERE id = $1
      `, [id]);
  
      return result.rows[0]; // إرجاع مصروف واحد
    } catch (error) {
      console.error('Error fetching expense by ID:', error);
      throw error;
    }
  };

  exports.deleteExpenseById = async (id) => {
    const query = 'DELETE FROM expenses WHERE id = $1';
    return await pool.query(query, [id]);
  };
  