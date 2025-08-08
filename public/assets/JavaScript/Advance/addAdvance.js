window.addEventListener('load', async () => {
    try {
      const res = await fetch('http://localhost:1337/api/employes');
      if (!res.ok) throw new Error('فشل في جلب الموظفين');
      const employees = await res.json();
  
      const fullNameSelect = document.getElementById('fullName');
      employees.forEach(emp => {
        const option = document.createElement('option');
        option.value = emp.name;
        option.textContent = emp.name;
        fullNameSelect.appendChild(option);
      });
    } catch (err) {
      console.error('Error loading employee names:', err);
      alert('فشل في تحميل أسماء الموظفين');
    }
  });
  document.getElementById('advanceForm').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const formData = {
      fullName: document.getElementById('fullName').value,
      dept: document.getElementById('dept').value,
      amountNUM: document.getElementById('amountNUM').value,
      date: document.getElementById('date').value,
      time: document.getElementById('time').value,
      amountNotNum: document.getElementById('amountNotNum').value
    };
  console.log(formData);
    try {
      const response = await fetch('http://localhost:1337/api/advances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
  
      const result = await response.json();
  
      if (response.ok) {
        alert(result.message);
        document.getElementById('advanceForm').reset();
      } else {
        alert('فشل في حفظ السلفة: ' + result.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('حدث خطأ أثناء إرسال البيانات');
    }
  });