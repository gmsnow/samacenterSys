document.querySelector('.form').addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = {
      speacial: document.getElementById('speacial').value,
      fullName: document.getElementById('fullName').value,
      age: document.getElementById('age').value,
      sex: document.getElementById('sex').value,
      phone: document.getElementById('phone').value,
      date: document.getElementById('date').value
    };


if (formData.speacial === 'علاج طبيعي'){
    try {
        const response = await fetch('/addPatientPhysicalTherapy', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
  
        if (response.ok) {
          alert('تم الحفظ بنجاح');
          this.reset();
        } else {
          const errorData = await response.json();
          alert('فشل في الحفظ: ' + (errorData.message || response.statusText));
        }
      } catch (error) {
        console.error('Error:', error);
        alert('حدث خطأ أثناء إرسال البيانات');
      }
    }
  if (formData.speacial === 'تغذية') {
    try {
      const response = await fetch('/addPatientFeeding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('تم الحفظ بنجاح');
        this.reset();
        
      } else {
        const errorData = await response.json();
        alert('فشل في الحفظ: ' + (errorData.message || response.statusText));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('حدث خطأ أثناء إرسال البيانات');
    }
  } 
  
  
  
  });

