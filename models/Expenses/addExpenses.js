const pool = require('../../DB Connection/Expenses/ExpensesConnection');
exports.addExpenses = async ({ expenseType, amountNum, amountText, expenseDate, notes }) => {
    const query = `
    INSERT INTO expenses (expense_type, amount_numeric, amount_text, expense_date, notes)
    VALUES ($1, $2, $3, $4, $5)
  `;
    const values = [expenseType, amountNum, amountText, expenseDate, notes];
  
    return await pool.query(query, values);
  };