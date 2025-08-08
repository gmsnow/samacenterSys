const pool  = require('../../DB Connection/Documents and files/employesFileConnection')


exports.attendance = async (req, res) => {
    const { employee_id, status, date, time, note,sign } = req.body;
  
    try {
      const result = await pool.query(
        `INSERT INTO attendance (employee_id, status, date, time, note,sign)
         VALUES ($1, $2, $3, $4, $5,$6) RETURNING *`,
        [employee_id, status, date, time, note,sign]
      );
  
      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error('فشل في تسجيل الحضور:', err);
      res.status(500).json({ error: 'فشل في التسجيل' });
    }
  }

exports.checkout = async (req, res) => {
    const { employee_id, time_out, date ,sign} = req.body;
  
    if (!employee_id || !time_out) {
      return res.status(400).json({ error: "يرجى إرسال employee_id و time_out" });
    }
  
    // إذا لم يرسل التاريخ، نستخدم التاريخ الحالي
    const attendanceDate = date || new Date().toISOString().slice(0, 10); // yyyy-mm-dd
  
    try {
      const result = await pool.query(
        `INSERT INTO checkout (employee_id, time_out, date,sign)
         VALUES ($1, $2, $3,$4) RETURNING *`,
        [employee_id, time_out, attendanceDate,sign]
      );
  
      res.status(201).json({ message: "تم تسجيل الانصراف بنجاح", record: result.rows[0] });
    } catch (err) {
      console.error("فشل في تسجيل الانصراف:", err);
      res.status(500).json({ error: "فشل في تسجيل الانصراف" });
    }
  };
  exports.attendanceEdit = async (req, res) => {
    const { employee_id, date, status, time_in, time_out, sign } = req.body;
  
    // ✅ تأكيد التحويل إلى Boolean صريح
    const signValue = sign === true || sign === "true";
  
    try {
      const attendanceExists = await pool.query(
        `SELECT * FROM attendance WHERE employee_id = $1 AND date = $2`,
        [employee_id, date]
      );
  
      if (attendanceExists.rowCount > 0) {
        await pool.query(
          `UPDATE attendance SET status = $1, time = $2, sign = $3 WHERE employee_id = $4 AND date = $5`,
          [status, time_in, signValue, employee_id, date]
        );
      } else {
        await pool.query(
          `INSERT INTO attendance (employee_id, date, status, time, sign)
           VALUES ($1, $2, $3, $4, $5)`,
          [employee_id, date, status, time_in, signValue]
        );
      }
  
      // ✅ انصراف
      const checkoutExists = await pool.query(
        `SELECT * FROM checkout WHERE employee_id = $1 AND date = $2`,
        [employee_id, date]
      );
  
      if (checkoutExists.rowCount > 0) {
        await pool.query(
          `UPDATE checkout SET time_out = $1 WHERE employee_id = $2 AND date = $3`,
          [time_out, employee_id, date]
        );
      } else {
        await pool.query(
          `INSERT INTO checkout (employee_id, date, time_out) VALUES ($1, $2, $3)`,
          [employee_id, date, time_out]
        );
      }
  
      res.json({ message: "✅ تم تعديل أو إدخال الحضور والانصراف بنجاح" });
  
    } catch (err) {
      console.error("❌ خطأ في التعديل أو الإدخال:", err);
      res.status(500).json({ message: "حدث خطأ أثناء تعديل أو إدخال البيانات" });
    }
  };

  exports.deleteAttendanceRecord = async (req, res) => {
    const { employee_id, date } = req.body;
  
    try {
      await pool.query("DELETE FROM attendance WHERE employee_id = $1 AND date = $2", [employee_id, date]);
      await pool.query("DELETE FROM checkout WHERE employee_id = $1 AND date = $2", [employee_id, date]);
  
      res.json({ message: "تم حذف السجل من الجداول بنجاح" });
    } catch (err) {
      console.error("خطأ أثناء الحذف:", err);
      res.status(500).json({ error: "فشل في حذف السجل" });
    }
  };