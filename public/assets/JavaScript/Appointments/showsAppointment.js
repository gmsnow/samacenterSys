window.addEventListener('load', () => {
  fetch('http://localhost:1337/api/appointment')
  .then(response => {
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
  })
  .then(data => {
    const tbody = document.getElementById('appointmentsBody');
    tbody.innerHTML = '';

    data.forEach((e, index) => {
      const {
        id,
        patient_name,
        email,
        phone,
        appointment_date,
        appointment_time,
        doctor,
        notes,
        attendance
      } = e;
      
   
      // Determine which button is active
      const dateOnly = appointment_date.split('T')[0];

      // Create unique name/id suffix for each group
      const groupName = `attendance-${id}`;

      const row = `
        <tr>
          <th>${id}</th>
          <td>${patient_name}</td>
          <td>${email}</td>
          <td>${phone}</td>
          <td>${dateOnly}</td>
          <td>${appointment_time}</td>
          <td>${doctor}</td>
          <td>${notes}</td>
          <td>
            <button class="btn btn-sm btn-warning" onclick="openModal(${id})">تعديل</button>
            <button class="btn btn-sm btn-danger" onclick="confirmDelete(${id}, '${patient_name}', '${appointment_date}')">حذف</button>
            
            <div class="btn-group" role="group" aria-label="attendance status">
              <input type="radio" class="btn-check" name="${groupName}" id="attended-${id}" value="حضر" autocomplete="off" ${attendance === 'حضر' ? 'checked' : ''}>
              <label class="btn ${attendance === 'حضر' ? 'btn-success' : 'btn-outline-success'} btn-sm" for="attended-${id}">حضر</label>

              <input type="radio" class="btn-check" name="${groupName}" id="pending-${id}" value="قيد الانتضار" autocomplete="off" ${attendance === 'قيد الانتضار' ? 'checked' : ''}>
              <label class="btn ${attendance === 'قيد الانتضار' ? 'btn-warning' : 'btn-outline-warning'} btn-sm" for="pending-${id}">قيد الانتضار</label>

              <input type="radio" class="btn-check" name="${groupName}" id="absent-${id}" value="لم يحضر" autocomplete="off" ${attendance === 'لم يحضر' ? 'checked' : ''}>
              <label class="btn ${attendance === 'لم يحضر' ? 'btn-danger' : 'btn-outline-danger'} btn-sm" for="absent-${id}">لم يحضر</label>
            </div>
          </td>
        </tr>
      `;

      tbody.insertAdjacentHTML('beforeend', row);

       const radios = document.getElementsByName(groupName);
      radios.forEach(radio => {
        radio.addEventListener('change', () => {
          const newAttendance = radio.value;
          // استدعاء تحديث عبر API
          fetch(`http://localhost:1337/api/appointment/${id}/attendance`, {
            method: 'PUT', // أو PATCH حسب API الخاص بك
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newAttendance })
          })
          .then(res => {
            if (!res.ok) throw new Error('Failed to update attendance');
            return res.json();
          })
          .then(data => {
            alert(`تم تحديث حالة الحضور إلى: ${newAttendance}`);
            // يمكنك تحديث الواجهة حسب الحاجة هنا
          })
          .catch(err => {
            console.error('Update attendance error:', err);
            alert('حدث خطأ أثناء تحديث حالة الحضور');
          });
        });
      });
    });
  })
  .catch(error => console.error('Fetch error:', error));
});
 
function handleAttendanceChange(event, id) {
  const selected = event.target.value;

  fetch(`/api/appointment/${id}/attendance`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: selected }),
  })
    .then((res) => res.json())
    .catch((err) => {
      console.error('Error updating attendance:', err);
      alert('فشل في تحديث حالة الحضور');
    });
}
  function openModal(id) {
    document.getElementById('appointmentId').value = id;
    fetch(`http://localhost:1337/api/appointment/${id}`)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      // Populate form fields with fetched data
      // document.getElementById("appointmentId").value = data.patient_name || '';
      document.getElementById("name").value = data.patient_name || '';
      document.getElementById("email").value = data.email || '';
      document.getElementById("phone").value = data.phone || '';
      const dateTimeFromBackend = data.appointment_date;
      const dateOnly = dateTimeFromBackend.split('T')[0];
      document.getElementById("date").value = dateOnly || '';
      document.getElementById("time").value = data.appointment_time || '';
      document.getElementById("doctor").value = data.doctor || '';
      document.getElementById("notes").value = data.notes || '';
      // Show modal
      document.getElementById("formModal").style.display = "flex";
    })
    .catch(err => {
      console.error("Error fetching appointment:", err);
      alert("فشل في تحميل بيانات الموعد");
    });
}

  function closeModal() {
    document.getElementById("formModal").style.display = "none";
  }

  // Optional: close modal when clicking outside the form
  window.onclick = function(e) {
    const modal = document.getElementById("formModal");
    if (e.target === modal) {
      modal.style.display = "none";
    }
  }
  document.getElementById('editform').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const id = document.getElementById('appointmentId').value;
    console.log(id);
  
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      date: document.getElementById('date').value,
      time: document.getElementById('time').value,
      doctor: document.getElementById('doctor').value,
      notes: document.getElementById('notes').value
    };
  
    fetch(`/api/appointment/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      closeModal('formModal');
      location.reload();
      // Optionally, refresh your data table or UI here
    })
    .catch(err => {
      console.error("Error updating appointment:", err);
      alert("حدث خطأ أثناء تحديث البيانات");
    });
  });
  

  function confirmDelete(id, patientName, appointmentDate) {
    const dateOnly = appointmentDate.split('T')[0];
    const confirmed = confirm(`هل تريد حذف الموعد للمريض: ${patientName} بتاريخ: ${dateOnly} ؟`);
  
    if (confirmed) {
      // Call delete API or handle delete
      deleteAppointment(id);
    }
  }


  function deleteAppointment(id) {
    fetch(`http://localhost:1337/api/appointment/${id}`, {
      method: 'DELETE',
    })
    .then(res => {
      if (!res.ok) throw new Error('Failed to delete');
      return res.json();
    })
    .then(data => {
      alert(data.message || 'تم حذف الموعد بنجاح');
      // Refresh the appointments list or remove the row from table
      window.location.reload(); // simple way to refresh
    })
    .catch(err => {
      console.error('Delete error:', err);
      alert('حدث خطأ أثناء الحذف');
    });
  }



  let appointmentToDeleteId = null;


// Confirm button
document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
  if (!appointmentToDeleteId) return;

  fetch(`http://localhost:1337/api/appointment/${appointmentToDeleteId}`, {
    method: 'DELETE',
  })
  .then(res => {
    if (!res.ok) throw new Error('فشل الحذف');
    return res.json();
  })
  .then(data => {
    alert(data.message || 'تم حذف الموعد بنجاح');
    document.getElementById('deleteModal').style.display = 'none';
    // Refresh list or remove row
    window.location.reload();
  })
  .catch(err => {
    console.error(err);
    alert('حدث خطأ أثناء الحذف');
  });
});

// Cancel button
document.getElementById('cancelDeleteBtn').addEventListener('click', () => {
  appointmentToDeleteId = null;
  document.getElementById('deleteModal').style.display = 'none';
});

// Optional: close modal by clicking outside modal-content
window.addEventListener('click', (e) => {
  const modal = document.getElementById('deleteModal');
  if (e.target === modal) {
    appointmentToDeleteId = null;
    modal.style.display = 'none';
  }
});
