document.getElementById('addExpenseForm').addEventListener('submit', async function(e) {
    e.preventDefault();
  
    const data = {
      expenseType: this.expenseType.value,
      amountNum: Number(this.amountNum.value),
      amountText: this.amountText.value,
      expenseDate: this.expenseDate.value,
      notes: this.notes.value
    };
  console.log(data);
    try {
      const res = await fetch('http://localhost:1337/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
  
      const result = await res.json();
  
      if (res.ok) {
        alert('تم حفظ المصروف بنجاح');
        this.reset();
      } else {
        alert(result.message || 'فشل في حفظ المصروف');
      }
    } catch (err) {
      console.error('Error adding expense:', err);
      alert('حدث خطأ أثناء حفظ المصروف');
    }
  });