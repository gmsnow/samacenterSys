pool = require('../../DB Connection/Patients/patientConnection')
exports.PhysicalTherapy = async () => {
    try {
      const query = 'SELECT * FROM addPatientPhysicalTherapy ORDER BY id ASC';
      const result = await pool.query(query);
      return result.rows;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      throw error;
    }
  };
exports.PatientFeeding = async () => {
    try {
      const query = 'SELECT * FROM addPatientFeeding ORDER BY id ASC';
      const result = await pool.query(query);
      return result.rows;
    } catch (error) {
      console.error('Error fetching Patient:', error);
      throw error;
    }
  };

  exports.getPatientByIdFromTable = async (id, tableName) => {
    const allowedTables = ['addPatientPhysicalTherapy', 'addPatientFeeding'];
    if (!allowedTables.includes(tableName)) {
      throw new Error('Invalid table name');
    }
  
    const result = await pool.query(`SELECT * FROM ${tableName} WHERE id = $1`, [id]);
    return result.rows[0];
  };
  exports.updatePatient = async (req, res) => {
    const { id } = req.params;
    const { speacial, fullname, age, sex, phone, dates, table } = req.body;
  
    // Allowed tables (your actual table names)
    const allowedTables = ['addPatientPhysicalTherapy', 'addPatientFeeding'];
  
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: 'Invalid table name' });
    }
  
    try {
      // Build dynamic query string (safe because table name is validated)
      const query = `
        UPDATE ${table}
        SET speacial = $1,
            fullname = $2,
            age = $3,
            sex = $4,
            phone = $5,
            dates = $6
        WHERE id = $7
        RETURNING *
      `;
  
      const values = [speacial, fullname, age, sex, phone, dates, id];
  
      const result = await pool.query(query, values);
  
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Patient not found' });
      }
  
      res.json({ message: 'تم التعديل بنجاح', patient: result.rows[0] });
    } catch (error) {
      console.error('فشل التعديل:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  

  exports.deletePatient = async (req, res) => {
    const { id } = req.params;
  const { table } = req.body;


  const allowedTables = ['addPatientPhysicalTherapy', 'addPatientFeeding'];

  if (!allowedTables.includes(table)) {
    return res.status(400).json({ error: 'نوع المعاينة غير معروف!' });
  }

  try {
    const result = await pool.query(`DELETE FROM ${table} WHERE id = $1 RETURNING *`, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'المريض غير موجود' });
    }

    res.json({ message: 'تم حذف المريض بنجاح', patient: result.rows[0] });
  } catch (error) {
    console.error('Error deleting patient:', error);
    res.status(500).json({ error: 'حدث خطأ أثناء الحذف' });
  }
};
  
exports.getAllPatientsFromBothTables = async () => {
  const query = `
    SELECT id, fullname, age, sex, phone, dates, 'علاج طبيعي' AS speacial
    FROM addPatientPhysicalTherapy
    UNION ALL
    SELECT id, fullname, age, sex, phone, dates, 'تغذية' AS speacial
    FROM addPatientFeeding
    ORDER BY dates DESC;
  `;
  const result = await pool.query(query);
  return result.rows;
};


//#########################
exports.dailyPatientscount = async () => {
  try {
    const today = new Date()
    const formattedDate = today.toISOString().split('T')[0]; 
    const query = `
      SELECT
        (SELECT COUNT(*) FROM addpatientFeeding where dates::DATE = $1::DATE) +
        (SELECT COUNT(*) FROM addpatientphysicalTherapy WHERE dates::DATE = $1::DATE) AS total_patients;
    `;
    const result = await pool.query(query, [formattedDate]);
    const count = result.rows[0].total_patients;
    console.log('Total patients in both tables:', count);
    return parseInt(count, 10);
  } catch (error) {
    console.error('Error getting patient count:', error);
    throw error;
  }
};
exports.weeklyPatientscount = async () => {
  try {
    const query = `
      WITH week_bounds AS (
        SELECT
          CURRENT_DATE - ((EXTRACT(DOW FROM CURRENT_DATE)::int + 1) % 7) AS week_start,
          CURRENT_DATE - ((EXTRACT(DOW FROM CURRENT_DATE)::int + 1) % 7) + 6 AS week_end
      )
      SELECT
        (SELECT COUNT(*) FROM addpatientFeeding, week_bounds
         WHERE dates >= week_bounds.week_start AND dates <= week_bounds.week_end) +
        (SELECT COUNT(*) FROM addpatientphysicalTherapy, week_bounds
         WHERE dates >= week_bounds.week_start AND dates <= week_bounds.week_end)
        AS total_patients;
    `;
    const result = await pool.query(query);
    const count = result.rows[0].total_patients;
    console.log('Total patients this week (Sat-Fri):', count);
    return parseInt(count, 10);
  } catch (error) {
    console.error('Error getting weekly patient count:', error);
    throw error;
  }
}
exports.monthlyPatientCount  = async () => {
  try {
    const query = `
      SELECT
        (SELECT COUNT(*) FROM addpatientFeeding WHERE DATE_TRUNC('month', dates) = DATE_TRUNC('month', CURRENT_DATE)) +
        (SELECT COUNT(*) FROM addpatientphysicalTherapy WHERE DATE_TRUNC('month', dates) = DATE_TRUNC('month', CURRENT_DATE))
        AS total_patients;
    `;
    const result = await pool.query(query);
    const count = result.rows[0].total_patients;
    console.log('Total patients this month:', count);
    return parseInt(count, 10);
  } catch (error) {
    console.error('Error getting monthly patient count:', error);
    throw error;
  }
}
exports.dailyIncome = async () => {
  const today = new Date();
  const formattedDate = today.toISOString().split('T')[0]; // YYYY-MM-DD

  try {
    const query = `
      SELECT SUM(price) AS total_price
      FROM (
        SELECT dates, price FROM addpatientphysicaltherapy
        WHERE dates::date = $1
        UNION ALL
        SELECT dates, price FROM addpatientfeeding
        WHERE dates::date = $1
      ) AS combined;
    `;
    const result = await pool.query(query, [formattedDate]);
    console.log('Today\'s total income:', result.rows[0].total_price || 0);
    return result.rows[0].total_price || 0;
  } catch (error) {
    console.error('Error fetching today\'s income:', error);
    throw error;
  }
}
exports.weeklyIncome = async () => {
  try {
    const result = await pool.query(`
    SELECT
    dates::date AS date,
    TO_CHAR(dates::date, 'FMDay') AS day_name,
    SUM(price) AS total_income
  FROM (
    SELECT dates, price FROM addpatientFeeding
    UNION ALL
    SELECT dates, price FROM addpatientphysicalTherapy
    UNION ALL
    SELECT session_date, price FROM sessions
  ) AS sessions
  WHERE dates >= current_date - interval '6 days'
  GROUP BY dates::date
  ORDER BY dates::date DESC;
    `);
    return result.rows;
  } catch (error) {
    console.error('Database error in weeklyIncome:', error);
    throw error;
  }
};
exports.getTodayPatients = async () => {
  try {
    const result = await pool.query(`
      SELECT speacial, fullname, age, price, dates
      FROM public.addpatientphysicaltherapy
      WHERE dates::date = CURRENT_DATE

      UNION ALL

      SELECT speacial, fullname, age, price, dates
      FROM public.addpatientfeeding
      WHERE dates::date = CURRENT_DATE

      ORDER BY dates ASC;
    `);
    return result.rows;
  } catch (error) {
    console.error('Error fetching today\'s patients:', error);
    throw error;
  }
};