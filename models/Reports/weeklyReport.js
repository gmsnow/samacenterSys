const poolPatients = require('../../DB Connection/Patients/patientConnection');
const poolMoney = require('../../DB Connection/Advance/advanceConnection');

function getWeekRange() {
    const today = new Date();
    const day = today.getDay(); // Sunday = 0
    const diffToSunday = day;
    const diffToSaturday = 6 - day;
  
    const start = new Date(today);
    start.setDate(today.getDate() - diffToSunday);
    const end = new Date(today);
    end.setDate(today.getDate() + diffToSaturday);
  
    const format = (d) => d.toISOString().split('T')[0];
    return { startDate: format(start), endDate: format(end) };
  }
  
  exports.getWeeklyReportData = async () => {
    const { startDate, endDate } = getWeekRange();
  
    const [sessions, advances, expenses] = await Promise.all([
      poolPatients.query(
        `SELECT name, session_type, price, notes, session_date 
         FROM sessions 
         WHERE session_date BETWEEN $1 AND $2`,
        [startDate, endDate]
      ),
      poolMoney.query(
        `SELECT full_name, dept, amount_numeric, amount_text, advance_date, advance_time 
         FROM advances 
         WHERE advance_date BETWEEN $1 AND $2`,
        [startDate, endDate]
      ),
      poolMoney.query(
        `SELECT expense_type, amount_numeric, amount_text, expense_date 
         FROM expenses 
         WHERE expense_date BETWEEN $1 AND $2`,
        [startDate, endDate]
      ),
    ]);
  
    return {
      startDate,
      endDate,
      sessions: sessions.rows,
      advances: advances.rows,
      expenses: expenses.rows,
    };
  };