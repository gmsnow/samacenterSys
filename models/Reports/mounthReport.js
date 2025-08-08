const poolPatients = require('../../DB Connection/Patients/patientConnection');
const poolMoney = require('../../DB Connection/Advance/advanceConnection');


exports.getMonthlyReport = async (req, res) => {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    // بداية الشهر (اليوم 1 الساعة 00:00:00)
    const startDate = new Date(year, month, 1, 0, 0, 0, 0);
    // نهاية الشهر (آخر يوم من الشهر الساعة 23:59:59)
    const endDate = new Date(year, month + 1, 0, 23, 59, 59, 999);

    console.log('--- getMonthlyReport called ---');
    console.log('Start Date:', startDate.toISOString());
    console.log('End Date:', endDate.toISOString());

    // استعلامات قاعدة البيانات
    const [sessions, advances, expenses] = await Promise.all([
      poolPatients.query(
        `SELECT name, session_type, price, notes, session_date 
         FROM sessions 
         WHERE session_date >= $1 AND session_date <= $2 
         ORDER BY session_date`,
        [startDate.toISOString(), endDate.toISOString()]
      ),
      poolMoney.query(
        `SELECT full_name, dept, amount_numeric, amount_text, advance_date, advance_time 
         FROM advances 
         WHERE advance_date >= $1 AND advance_date <= $2 
         ORDER BY advance_date`,
        [startDate.toISOString(), endDate.toISOString()]
      ),
      poolMoney.query(
        `SELECT expense_type, amount_numeric, amount_text, expense_date 
         FROM expenses 
         WHERE expense_date >= $1 AND expense_date <= $2 
         ORDER BY expense_date`,
        [startDate.toISOString(), endDate.toISOString()]
      )
    ]);

    return ({
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      sessions: sessions.rows,
      advances: advances.rows,
      expenses: expenses.rows,
    });
  } catch (err) {
    console.error('❌ Error generating monthly report:', err);
    res.status(500).json({ message: 'فشل في تحميل تقرير الشهر' });
  }
};