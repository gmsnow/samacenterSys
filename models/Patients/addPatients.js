const pool = require('../../DB Connection/Patients/patientConnection')

exports.addPatientPhysicalTherapy = async (req, res) => {
  const { speacial, fullName, age, sex, phone, date } = req.body;

  try {
    
    const price = age >= 14 ? 3000 : 1500;
    const values = [speacial, fullName, age, sex, phone, date, price];
    // 1. Insert the new patient
    const result = await pool.query(
      `INSERT INTO addpatientphysicaltherapy (speacial, fullName, age, sex, phone, dates, price)
       VALUES ($1, $2, $3, $4, $5, $6,$7)
       RETURNING *`,
      values
    );

    // 2. Reset ID sequence safely
    await pool.query(
      `SELECT setval('addpatientphysicaltherapy_id_seq', (SELECT MAX(id) FROM addpatientphysicaltherapy));`
    );
    await pool.query(`ALTER TABLE addpatientphysicaltherapy DROP CONSTRAINT addpatientphysicaltherapy_pkey;`);

    await pool.query(`
      WITH ranked_rows AS (
        SELECT id, ROW_NUMBER() OVER (ORDER BY id) AS new_id
        FROM addpatientphysicaltherapy
      )
      UPDATE addpatientphysicaltherapy
      SET id = ranked_rows.new_id
      FROM ranked_rows
      WHERE addpatientphysicaltherapy.id = ranked_rows.id;
    `);

    await pool.query(`ALTER TABLE addpatientphysicaltherapy ADD PRIMARY KEY (id);`);

    await pool.query(`SELECT setval('addpatientphysicaltherapy_id_seq', (SELECT MAX(id) FROM addpatientphysicaltherapy));`);
    // 3. Send final response
    res.json({ message: 'تم إضافة المريض بنجاح', addpatientphysicaltherapy: result.rows[0] });

  } catch (error) {
    console.error('Error inserting patient or resetting IDs:', error);
    res.status(500).json({ message: 'خطأ في السيرفر' });
  }
};

exports.addPatientFeeding = async (req, res) => {
  const { speacial, fullName, age, sex, phone, date } = req.body;
  
  try {
    const price = age >= 14 ? 3000 : 1500;
    const result = await pool.query(
      `INSERT INTO addPatientFeeding (speacial, fullName, age, sex, phone, dates,price)
       VALUES ($1, $2, $3, $4, $5, $6,$7) RETURNING *`,
      [speacial, fullName, age, sex, phone, date, price]
    );

    // تحديث تسلسل الـ id فقط (وليس كل الـ id)
    await pool.query(
      `SELECT setval('addPatientFeeding_id_seq', (SELECT MAX(id) FROM addPatientFeeding));`
    );
    await pool.query(`ALTER TABLE addPatientFeeding DROP CONSTRAINT addPatientFeeding_pkey;`);

    await pool.query(`
      WITH ranked_rows AS (
        SELECT id, ROW_NUMBER() OVER (ORDER BY id) AS new_id
        FROM addPatientFeeding
      )
      UPDATE addPatientFeeding
      SET id = ranked_rows.new_id
      FROM ranked_rows
      WHERE addPatientFeeding.id = ranked_rows.id;
    `);

    await pool.query(`ALTER TABLE addPatientFeeding ADD PRIMARY KEY (id);`);

    await pool.query(`SELECT setval('addPatientFeeding_id_seq', (SELECT MAX(id) FROM addPatientFeeding));`);

    // إرسال الاستجابة
    res.json({
      message: 'تم إضافة المريض بنجاح',
      patient: result.rows[0]
    });

  } catch (error) {
    console.error('Error inserting patients:', error);
    res.status(500).json({ message: 'خطأ في السيرفر' });
  }
};