const pool = require('../../DB Connection/Advance/advanceConnection')
exports.getAllAdvances = async () => {
    try {
      const result = await pool.query('SELECT * FROM advances ORDER BY advance_date DESC, advance_time DESC');
      return result.rows;
    } catch (error) {
      console.error('Error fetching advances:', error);
      return [];
    }
  };
exports.advancesEdit = async (req, res) => {
    const id = req.params.id;
    const { fullName, dept, amountNUM, amountNotNum, date, time } = req.body;
  
    try {
      // Example: using your pool to update DB
      await pool.query(
        `UPDATE advances SET full_name=$1, dept=$2, amount_numeric=$3, amount_text=$4, advance_date=$5, advance_time=$6 WHERE id=$7`,
        [fullName, dept, amountNUM, amountNotNum, date, time, id]
      );
  
      res.json({ message: 'تم تحديث السلفة بنجاح' });
    } catch (error) {
      console.error('Error updating advance:', error);
      res.status(500).json({ message: 'فشل في تحديث السلفة' });
    }
  }
  exports.deleteAdvanceById = async (id) => {
    const query = 'DELETE FROM advances WHERE id = $1';
    return await pool.query(query, [id]);
  };
  