pool = require('../../DB Connection/Patients/patientConnection')
exports.sessions = async () => {
    const result = await pool.query('SELECT * FROM sessions ORDER BY session_date DESC');
    return result.rows;
  };
  
  exports.insertSession = async (sessionData) => {
    const {
      name, session_date, session_type, therapist_name,
      price, notes, attended
    } = sessionData;
    const result = await pool.query(
      `INSERT INTO sessions (
        name,session_date, session_type, therapist_name,
        price, notes, attended
      ) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, session_date, session_type, therapist_name, price, notes, attended]
    );
    return result.rows[0];
  };
  
 
  exports.updateSessionStatus = async (req, res) => {
    const id = req.params.id;
    const { status } = req.body;
  
    try {
      const result = await pool.query(
        'UPDATE sessions SET status = $1 WHERE id = $2 RETURNING *',
        [status, id]
      );
  
      if (result.rowCount === 0) {
        return res.status(404).json({ message: 'لم يتم العثور على الجلسة' });
      }
  
      res.status(200).json({ message: 'تم تحديث الحالة بنجاح ✅', session: result.rows[0] });
    } catch (error) {
      console.error('Error updating session status:', error);
      res.status(500).json({ message: 'خطأ في الخادم الداخلي ❌' });
    }
  };


  exports.updateSession = async (req, res) => {
    const sessionId = req.params.id;
    const {
      name,
      session_date,
      session_type,
      therapist_name,
      price,
      notes,
      attended
    } = req.body;
    try {
      const result = await pool.query(`
        UPDATE sessions
        SET 
          name = $1,
          session_date = $2,
          session_type = $3,
          therapist_name = $4,
          price = $5,
          notes = $6,
          attended = $7
        WHERE id = $8
        RETURNING *;
      `, [name, session_date, session_type, therapist_name, price, notes, attended, sessionId]);
  
      if (result.rowCount === 0) {
        return res.status(404).json({ message: 'الجلسة غير موجودة' });
      }
  
      res.json({ message: 'تم التحديث بنجاح ✅', session: result.rows[0] });
    } catch (err) {
      console.error('Error updating session:', err);
      res.status(500).json({ message: 'حدث خطأ في الخادم ❌' });
    }
  };

  exports.completedThisMonth = async () => {
    try {
      const queryCompleted = `
        SELECT COUNT(*) AS completed_count
        FROM public.sessions
        WHERE status = 'completed'
        AND date_trunc('month', session_date) = date_trunc('month', CURRENT_DATE);
      `;
  
      const queryTotal = `
        SELECT COUNT(*) AS total_count
        FROM public.sessions
        WHERE date_trunc('month', session_date) = date_trunc('month', CURRENT_DATE);
      `;
  
      const [completedResult, totalResult] = await Promise.all([
        pool.query(queryCompleted),
        pool.query(queryTotal)
      ]);
  
      const completed = parseInt(completedResult.rows[0].completed_count, 10);
      const total = parseInt(totalResult.rows[0].total_count, 10);
  
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
      return {
        completed,
        total,
        percentage,
      };
    } catch (error) {
      console.error('Error fetching completed sessions this month:', error);
      throw error;
    }
  };
  exports.in_progressThisMonth = async () => {
    try {
      const queryInProgress = `
        SELECT COUNT(*) AS in_progress_count
        FROM public.sessions
        WHERE status = 'in_progress'
        AND date_trunc('month', session_date) = date_trunc('month', CURRENT_DATE);
      `;
  
      const queryTotal = `
        SELECT COUNT(*) AS total_count
        FROM public.sessions
        WHERE date_trunc('month', session_date) = date_trunc('month', CURRENT_DATE);
      `;
  
      const [inProgressResult, totalResult] = await Promise.all([
        pool.query(queryInProgress),
        pool.query(queryTotal)
      ]);
  
      const in_progress = parseInt(inProgressResult.rows[0].in_progress_count, 10);
      const total = parseInt(totalResult.rows[0].total_count, 10);
  
      const percentage = total > 0 ? Math.round((in_progress / total) * 100) : 0;
  
      return {
        in_progress,
        total,
        percentage,
      };
    } catch (error) {
      console.error('Error fetching in-progress sessions this month:', error);
      throw error;
    }
  };


  exports.negativeThisMonth = async () => {
    try {
      const queryNegative = `
        SELECT COUNT(*) AS negative_count
        FROM public.sessions
        WHERE status = 'negative'
        AND date_trunc('month', session_date) = date_trunc('month', CURRENT_DATE);
      `;
      const queryTotal = `
        SELECT COUNT(*) AS total_count
        FROM public.sessions
        WHERE date_trunc('month', session_date) = date_trunc('month', CURRENT_DATE);
      `;
  
      const [negativeResult, totalResult] = await Promise.all([
        pool.query(queryNegative),
        pool.query(queryTotal)
      ]);
  
      const negative = parseInt(negativeResult.rows[0].negative_count, 10);
      const total = parseInt(totalResult.rows[0].total_count, 10);
  
      const percentage = total > 0 ? Math.round((negative / total) * 100) : 0;
  
      return {
        negative,
        total,
        percentage,
      };
    } catch (error) {
      console.error('Error fetching negative sessions this month:', error);
      throw error;
    }
  };
  exports.sessionsDaily = async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const query = `
        SELECT SUM(price) AS total_price
        FROM sessions
        WHERE DATE(session_date) = $1
      `;
      const result = await pool.query(query, [today]);
      res.json({ total_price: result.rows[0].total_price || 0 });
    } catch (error) {
      console.error('خطأ في جلب جلسات اليوم:', error);
      res.status(500).json({ error: 'حدث خطأ أثناء جلب الجلسات اليومية' });
    }
  };