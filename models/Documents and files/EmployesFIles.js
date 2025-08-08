const pool = require('../../DB Connection/Documents and files/employesFileConnection'); // تأكد أنك تستخدم pool الصحيح للاتصال بقاعدة البيانات
// تأكد أنك تستخدم pool الصحيح للاتصال بقاعدة البيانات

exports.employes = async () => {
    const query = `SELECT * FROM public.employees ORDER BY id ASC;`;
    const result = await pool.query(query);
    return result.rows;
  };

  exports.getEmployeeById = async (id) => {
    const query = `SELECT * FROM public.employees WHERE id = $1`;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  };
  exports.doctors = async () => {
    const query = `SELECT * FROM public.employees
    WHERE speacial = 'دكتور علاج طبيعي' OR speacial = 'علاج طبيعي';`;
    const result = await pool.query(query);
    return result.rows || null;
  };

  

  


  exports.getEmployeeAttendance = async (id) =>  {
    // تحقق من صحة id
    if (!id) throw new Error('المعرف مفقود');
  
    const employeeRes = await pool.query('SELECT name ,speacial FROM employees WHERE id = $1', [id]);
    if (employeeRes.rowCount === 0) throw new Error('الموظف غير موجود');
  
    const employeeName = employeeRes.rows[0].name;
    const speacials = employeeRes.rows[0].speacial;
  
    const attendanceRes = await pool.query(`
      SELECT date, status, time,sign
      FROM attendance
      WHERE employee_id = $1
      ORDER BY date DESC
    `, [id]);
  
    const checkoutRes = await pool.query(`
      SELECT date, time_out
      FROM checkout
      WHERE employee_id = $1
      ORDER BY date DESC
    `, [id]);
  
    const records = {};
  
    attendanceRes.rows.forEach(row => {
      console.log(row.sign);
      records[row.date] = {
        date: row.date,
        status: row.status,
        time_in: row.time,
        time_out: '—',
        sign:row.sign
      };
    });
  
    checkoutRes.rows.forEach(row => {
      if (records[row.date]) {
        records[row.date].time_out = row.time_out;
      } else {
        records[row.date] = {
          date: row.date,
          status: '—',
          time_in: '—',
          time_out: row.time_out
        };
      }
    });
  
    return {
      name: employeeName,
      speacial:speacials,
      records: Object.values(records)
    };
  }

