const poolPatients = require('../../DB Connection/Patients/patientConnection');
const poolMoney = require('../../DB Connection/Advance/advanceConnection');

exports.getTodaySummary = async () => {
  try {
    const [incomeResult, advancesResult, expensesResult] = await Promise.all([

      // مجموع السعر من جداول المرضى لليوم فقط
      poolPatients.query(`
        SELECT COALESCE(SUM(price), 0) AS total_income
        FROM (
          SELECT price, dates FROM addpatientphysicaltherapy WHERE dates::date = CURRENT_DATE
          UNION ALL
          SELECT price, dates FROM addpatientfeeding WHERE dates::date = CURRENT_DATE
          UNION ALL
          SELECT price, session_date AS dates FROM sessions WHERE session_date::date = CURRENT_DATE
        ) AS all_services;
      `),

      // مجموع السلف من جدول advances في قاعدة money لليوم فقط (باستخدام amount_numeric)
      poolMoney.query(`
        SELECT COALESCE(SUM(amount_numeric), 0) AS total_advances
        FROM advances
        WHERE advance_date::date = CURRENT_DATE;
      `),

      // مجموع المصروفات من جدول expenses في قاعدة money لليوم فقط (باستخدام amount_numeric)
      poolMoney.query(`
        SELECT COALESCE(SUM(amount_numeric), 0) AS total_expenses
        FROM expenses
        WHERE expense_date::date = CURRENT_DATE;
      `)
    ]);

    return {
      total_income: incomeResult.rows[0].total_income,
      total_advances: advancesResult.rows[0].total_advances,
      total_expenses: expensesResult.rows[0].total_expenses
    };

  } catch (error) {
    console.error('Error fetching today summary:', error);
    throw error;
  }
};


exports.getDailyIncomeDetails = async (req, res) => {
    try {
      const result = await poolPatients.query(`
      SELECT * FROM (
        SELECT 
          fullname AS patient_name, 
          speacial AS service_type, 
          price, 
          NULL AS notes, 
          dates
        FROM addpatientphysicaltherapy
        WHERE dates::date = CURRENT_DATE
    
        UNION ALL
    
        SELECT 
          fullname AS patient_name, 
          speacial AS service_type, 
          price, 
          NULL AS notes, 
          dates
        FROM addpatientfeeding
        WHERE dates::date = CURRENT_DATE
    
        UNION ALL
    
        SELECT 
          name AS patient_name, 
          session_type AS service_type, 
          price, 
          notes, 
          session_date AS dates
        FROM sessions
        WHERE session_date::date = CURRENT_DATE
      ) AS combined(patient_name, service_type, price, notes, dates)
      ORDER BY dates DESC;
      `);
  
      return result.rows;
    } catch (error) {
      console.error('Error fetching daily income details:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };



  exports.getDailyAdvances = async (req, res) => {
    try {
      const result = await poolMoney.query(`
        SELECT full_name, dept, amount_numeric, advance_date, advance_time
        FROM advances
        WHERE advance_date::date = CURRENT_DATE
        ORDER BY id DESC
      `);
      return result.rows
    } catch (err) {
      console.error('Error fetching advances:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  };


  exports.getDailyExpenses = async (req, res) => {
    try {
      const result = await poolMoney.query(`
        SELECT expense_type, amount_numeric, amount_text, expense_date
        FROM expenses
        WHERE expense_date::date = CURRENT_DATE
        ORDER BY id DESC
      `);
      return result.rows
    } catch (err) {
      console.error('Error fetching expenses:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  