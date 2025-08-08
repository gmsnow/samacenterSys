function fetchData(url, tbodyId, type) {
    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(data => {
        const tbody = document.getElementById(tbodyId);
        tbody.innerHTML = '';
  
        data.forEach(e => {
          const { id, speacial, fullname, age, sex, phone, dates } = e;
          const dateOnly = dates?.split('T')[0] || '';
  
          const row = `
            <tr>
              <td>${id}</td>
              <td>${speacial}</td>
              <td>${fullname}</td>
              <td>${age}</td>
              <td>${sex}</td>
              <td>${phone}</td>
              <td>${dateOnly}</td>
              <td>
                <button class="btn btn-sm btn-warning" onclick="openModal(${id}, '${type}')">تعديل</button>
                <button class="btn btn-sm btn-danger" onclick="confirmDelete(${id}, '${speacial}')">حذف</button>
              </td>
            </tr>
          `;
          tbody.insertAdjacentHTML('beforeend', row);
        });
      })
      .catch(error => console.error('Fetch error:', error));
  }
  
  window.addEventListener('load', () => {
    fetchData('http://localhost:1337/api/PhysicalTherapy', 'PhysicalTherapyTbody', 'addPatientPhysicalTherapy');
    fetchData('http://localhost:1337/api/PatientFeeding', 'PatientFeedingTbody', 'addPatientFeeding');
  });
  
  function openModal(id, type) {
    document.getElementById('PatientstId').value = id;
    fetch(`http://localhost:1337/api/patients/${id}?type=${type}`)
      .then(response => response.json())
      .then(data => {
        console.log(data)
        // Assuming the API returns an object with these fields:
        document.getElementById("speacial").value = data.speacial || '';
        document.getElementById("name").value = data.fullname || '';
        document.getElementById("age").value = data.age || '';
        document.getElementById("sex").value = data.sex || '';
        document.getElementById("phone").value = data.phone || '';
        // // Format date properly (YYYY-MM-DD)
        const dateOnly = data.dates ? data.dates.split('T')[0] : '';
        document.getElementById("date").value = dateOnly;
  
  
        // Show the modal
        document.getElementById("formModal").style.display = "flex";
      })
      .catch(err => {
        console.error("Error fetching patient:", err);
        alert("فشل في تحميل بيانات المريض");
      });
  }
  window.onclick = function(e) {
    const modal = document.getElementById("formModal");
    if (e.target === modal) {
      modal.style.display = "none";
    }
  }

  function closeModal() {
    document.getElementById("formModal").style.display = "none";
  }

  document.getElementById('editform').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const id = document.getElementById('PatientstId').value;
    console.log(id);
  
    const formData = {
      speacial: document.getElementById('speacial').value,
      fullname: document.getElementById('name').value,  // match your form id
      age: document.getElementById('age').value,
      sex: document.getElementById('sex').value,
      phone: document.getElementById('phone').value,
      dates: document.getElementById('date').value,
      table: document.getElementById('speacial').value === 'علاج طبيعي' ? 'addPatientPhysicalTherapy' : 'addPatientFeeding'
    };
  
    fetch(`http://localhost:1337/api/patients/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(response => {
      if (!response.ok) {
        return response.json().then(err => { throw err; });
      }
      return response.json();
    })
    .then(data => {
        alert(data.message);
        closeModal('formModal');
        location.reload();
    }
    )
    .catch(error => alert(error.message));
  });
  function confirmDelete(id, speacial) {
    const normalized = speacial.trim();
    const table =
      normalized === 'علاج طبيعي' ? 'addPatientPhysicalTherapy' :
      normalized === 'تغذية' ? 'addPatientFeeding' :
      null;
  
    if (!table) {
      alert("نوع المعاينة غير معروف!");
      return;
    }
    if (confirm("هل أنت متأكد أنك تريد حذف هذا المريض؟")) {
      fetch(`http://localhost:1337/api/patients/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table })
      })
      .then(response => response.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        alert(data.message);
        location.reload()
      })
      .catch(error => {
        console.error('Error:', error);
        alert('فشل في الحذف: ' + error.message);
      });
    }
  }