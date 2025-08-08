window.addEventListener('load', async () => {
  try {
    const response = await fetch('http://localhost:1337/api/doctors');
    if (!response.ok) throw new Error('Failed to fetch doctors');

    const doctors = await response.json();

    const doctorSelect = document.getElementById('doctor');
    doctorSelect.innerHTML = '<option value="" disabled selected>اختر الطبيب</option>';

    doctors.forEach(doc => {
      const option = document.createElement('option');
      option.value = doc.name; // ← إرسال الاسم بدلاً من id
      option.textContent = doc.name;
      doctorSelect.appendChild(option);
    });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    alert('فشل في تحميل قائمة الأطباء');
  }
});
document.getElementById('appointmentForm').addEventListener('submit', async function (e) {
    e.preventDefault(); // prevent page reload
  
    const formData = {
      patientName: document.getElementById('patientName').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      appointmentDate: document.getElementById('appointmentDate').value,
      appointmentTime: document.getElementById('appointmentTime').value,
      doctor: document.getElementById('doctor').value,
      notes: document.getElementById('notes').value
    };
  console.log(formData);
    try {
      const response = await fetch('/addAppointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        
        body: JSON.stringify(formData)
      }
      
      );
      const result = await response.json();
  
      if (response.ok) {
        alert(result.message); // تم إضافة الموعد بنجاح
        document.getElementById('appointmentForm').reset();
      } else {
        alert('فشل في إضافة الموعد: ' + result.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('حدث خطأ أثناء الإرسال');
    }
  });