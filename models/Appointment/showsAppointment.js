const pool = require('../../DB Connection/Appointments/appointmentConnection')
exports.showAppointments = async () => {
  try {
    const query = `
      SELECT * FROM appointments 
      WHERE attendance IN ('قيد الانتضار', 'لم يحضر') 
         OR attendance IS NULL
      ORDER BY id ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  } catch (error) {
    console.error('Error fetching appointments:', error);
    throw error;
  }
};
  exports.appointmentDaily = async () => {
    try {
      const query = `
        SELECT * 
        FROM appointments 
        WHERE appointment_date = CURRENT_DATE 
        ORDER BY id ASC
      `;
      const result = await pool.query(query);
      return result.rows;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      throw error;
    }
  };
  exports.getAppointmentById = async (id) => {
    const result = await pool.query('SELECT * FROM appointments WHERE id = $1', [id]);
    return result.rows[0]; // returns undefined if not found
  };
  exports.updateAppointment =  async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, date, time, doctor, notes } = req.body;
    try {
      const result = await pool.query(
        `UPDATE appointments 
         SET patient_name = $1, email = $2, phone = $3, appointment_date= $4,appointment_time= $5, doctor = $6, notes = $7  WHERE id = $8 RETURNING *`,
        [name, email, phone, date, time, doctor, notes, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Appointment not found" });
      }

      res.json({ message: "Appointment updated successfully", appointment: result.rows[0] });
    } catch (error) {
      console.error("Error updating appointment:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  exports.deleteAppointment = async (req, res) => {
    const { id } = req.params;
  
    try {
      const result = await pool.query(
        'DELETE FROM appointments WHERE id = $1 RETURNING *',
        [id]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Appointment not found' });
      }
  
      res.json({ message: 'تم حذف الموعد بنجاح', appointment: result.rows[0] });
    } catch (error) {
      console.error('Error deleting appointment:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  exports.attendanceStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
  
    try {
      await pool.query(
        `UPDATE public.appointments SET attendance = $1 WHERE id = $2`,
        [status, id]
      );
      res.json({ message: 'تم تحديث حالة الحضور بنجاح' });
    } catch (err) {
      console.error('Error updating attendance status:', err);
      res.status(500).json({ message: 'خطأ في تحديث الحالة' });
    }
  }
