const pool = require('../../DB Connection/Appointments/appointmentConnection');

exports.addAppointments = async (req, res) => {
  const { patientName, email, phone, appointmentDate, appointmentTime, doctor, notes } = req.body;

  try {
    // إدخال الموعد الجديد
    const insertResult = await pool.query(
      `INSERT INTO appointments (patient_name, email, phone, appointment_date, appointment_time, doctor, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [patientName, email, phone, appointmentDate, appointmentTime, doctor, notes]
    );
    await pool.query(
      `SELECT setval('appointments_id_seq', (SELECT MAX(id) FROM appointments));`
    );
    await pool.query(`ALTER TABLE appointments DROP CONSTRAINT appointments_pkey;`);

    await pool.query(`
      WITH ranked_rows AS (
        SELECT id, ROW_NUMBER() OVER (ORDER BY id) AS new_id
        FROM appointments
      )
      UPDATE appointments
      SET id = ranked_rows.new_id
      FROM ranked_rows
      WHERE appointments.id = ranked_rows.id;
    `);

    await pool.query(`ALTER TABLE appointments ADD PRIMARY KEY (id);`);

    await pool.query(`SELECT setval('appointments_id_seq', (SELECT MAX(id) FROM appointments));`);

    // إعادة ضبط تسلسل الـ id حسب أعلى قيمة حالياً
    await pool.query(`SELECT setval('appointments_id_seq', (SELECT MAX(id) FROM appointments));`);

    res.json({
      message: 'تم إضافة الموعد بنجاح',
      appointment: insertResult.rows[0]
    });

  } catch (error) {
    console.error('Error inserting appointment:', error);
    res.status(500).json({ message: 'خطأ في السيرفر' });
  }
};
