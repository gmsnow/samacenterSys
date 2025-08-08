const form1 = document.querySelector('.session-form-box')
async function fetchFromApi(endpoint, options = {}) {
    try {
      const response = await fetch('http://localhost:1337/api/sessions', options);
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      return await response.json();
    } catch (err) {
      console.error(`Error fetching from ${endpoint}:`, err);
      throw err;
    }
  }
 
  fetch('http://localhost:1337/api/doctors')
  .then(res => res.json())
  .then(therapists => {
    console.log(therapists);
    const select = document.getElementById('therapist_name');

    therapists.forEach(t => {
      const option = document.createElement('option');
      option.value = t.name;
      option.textContent = t.name;
      select.appendChild(option);
    });
  })
  .catch(error => {
    console.error('Failed to load therapists:', error);
  });


  async function populatePatientDropdown() {
    const select = document.getElementById("select_patient_status");
  
    try {
      const patients = await fetchFromApi("http://localhost:1337/api/sessions");
  
      // Reset options
      select.innerHTML = '<option disabled selected>اختر المريض</option>';
  
      // Insert options as HTML strings
      patients.forEach(patient => {
        if (patient.status !== 'completed') {
          const optionHTML = `<option value="${patient.id}">${patient.name}</option>`;
          select.insertAdjacentHTML('beforeend', optionHTML);
        }
      });
  
    } catch (err) {
      select.innerHTML = '<option disabled>فشل تحميل المرضى ❌</option>';
    }
  }

  // Load patients when the page is ready
  window.addEventListener("DOMContentLoaded", populatePatientDropdown);

form1.addEventListener('submit', async (e) =>{
    e.preventDefault(); // prevent the default form submission

    const data = {
      name: document.getElementById("name").value,
      session_date: document.getElementById("session_date").value,
      session_type: document.getElementById("session_type").value,
      therapist_name: document.getElementById("therapist_name").value,
      price: parseFloat(document.getElementById("price").value) || 0,
      notes: document.getElementById("notes").value,
      attended: document.getElementById("attended").checked
    };

    try {
      const response = await fetch("/sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        const result = await response.json();
        alert("✅ تم حفظ الجلسة بنجاح");
        // document.getElementById("sessionForm").reset();
      } else {
        alert("❌ حدث خطأ أثناء الحفظ");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("❌ فشل الاتصال بالخادم");
    }
}) 
  



  function updateStatusPreview() {
    const status = document.getElementById("select_status").value;
    const statusBox = document.getElementById("status_preview");
    statusBox.className = "status-display-box";

    if (status === "completed") {
      statusBox.textContent = "الحالة مكتملة";
      statusBox.classList.add("status-completed");
    } else if (status === "in_progress") {
      statusBox.textContent = "قيد المتابعة";
      statusBox.classList.add("status-in_progress");
    } else if (status === "negative") {
      statusBox.textContent = "حالة سلبية";
      statusBox.classList.add("status-negative");
    }
  }

  document.getElementById('statusForm').addEventListener('submit', submitStatusForm);

  async function submitStatusForm(e) {
    e.preventDefault();
    ;
    const id = document.getElementById("select_patient_status").value;
    const status = document.getElementById("select_status").value;
  
    try {
      const response = await fetch(`/api/sessions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });
  
      if (response.ok) {
        alert("تم تحديث حالة المريض بنجاح ✅");
      } else {
        alert("حدث خطأ أثناء تحديث الحالة ❌");
      }
    } catch (err) {
      console.error(err);
      alert("فشل الاتصال بالخادم ❌");
    }
  }


  async function loadSessions() {
    const tableBody = document.getElementById("sessionsTableBody");
    tableBody.innerHTML = '';

    try {
      const response = await fetch('http://localhost:1337/api/sessions');
      if (!response.ok) throw new Error('فشل في جلب الجلسات');

      const sessions = await response.json();

      if (sessions.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="9">لا توجد جلسات حالياً</td></tr>';
        return;
      }
      function formatDate(dateStr) {
const date = new Date(dateStr);
const day = date.getDate();
const month = date.getMonth() + 1; // لأن الأشهر تبدأ من 0
const year = date.getFullYear();
return `${day}/${month}/${year}`;
}
      sessions.forEach((session, index) => {
        const row = `
          <tr>
            <td>${index + 1}</td>
            <td>${session.name}</td>
            <td>${formatDate(session.session_date)}</td>
            <td>${session.session_type}</td>
            <td>${session.therapist_name}</td>
            <td>${session.price}</td>
            <td>${session.notes || ''}</td>
            <td>${session.attended ? '✔️' : '❌'}</td>
            <td>${session.status || '-'}</td>
          </tr>
        `;
        tableBody.insertAdjacentHTML('beforeend', row);
      });

    } catch (err) {
      console.error(err);
      tableBody.innerHTML = `<tr><td colspan="9">❌ فشل تحميل الجلسات</td></tr>`;
    }
  }

  window.addEventListener('DOMContentLoaded', loadSessions);



  async function loadSessionsForEdit() {
    const select = document.getElementById('select_edit_session');
    select.innerHTML = '<option disabled selected>تحميل...</option>';

    try {
      const res = await fetch('http://localhost:1337/api/sessions');
      const sessions = await res.json();

      select.innerHTML = '<option disabled selected>اختر جلسة للتعديل</option>';
      sessions.forEach(session => {
        const option = document.createElement('option');
        option.value = session.id;
        option.textContent = `${session.name} - ${session.session_date}`;
        option.dataset.session = JSON.stringify(session);
        select.appendChild(option);
      });
    } catch (err) {
      select.innerHTML = '<option disabled>فشل التحميل ❌</option>';
    }
  }

  async function loadSessionsForEdit() {
    const select = document.getElementById('select_edit_session');
    select.innerHTML = '<option disabled selected>تحميل الجلسات...</option>';
  
    try {
      const res = await fetch('http://localhost:1337/api/sessions');
      const sessions = await res.json();
  
      select.innerHTML = '<option disabled selected>اختر جلسة للتعديل</option>';
      sessions.forEach(session => {
        const option = document.createElement('option');
        option.value = session.id;
        option.textContent = `${session.name} - ${formatDate(session.session_date)}`;
        option.dataset.session = JSON.stringify(session);
        select.appendChild(option);
      });
    } catch (err) {
      select.innerHTML = '<option disabled>فشل تحميل الجلسات</option>';
    }
  }
  
  document.getElementById('select_edit_session').addEventListener('change', function () {
    const selected = this.options[this.selectedIndex];
    const session = JSON.parse(selected.dataset.session);
  
    document.getElementById('edit_name').value = session.name || '';
  
    if(session.session_date) {
      const d = new Date(session.session_date);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      document.getElementById('edit_session_date').value = `${yyyy}-${mm}-${dd}`;
    } else {
      document.getElementById('edit_session_date').value = '';
    }
  
    document.getElementById('edit_session_type').value = session.session_type || '';
    document.getElementById('edit_therapist_name').value = session.therapist_name || '';
    document.getElementById('edit_price').value = session.price || '';
    document.getElementById('edit_notes').value = session.notes || '';
    document.getElementById('edit_attended').checked = session.attended || false;
  });
  
  document.getElementById('editSessionForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('select_edit_session').value;
  
    const updatedData = {
      name: document.getElementById('edit_name').value,
      session_date: document.getElementById('edit_session_date').value,
      session_type: document.getElementById('edit_session_type').value,
      therapist_name: document.getElementById('edit_therapist_name').value,
      price: parseFloat(document.getElementById('edit_price').value) || 0,
      notes: document.getElementById('edit_notes').value,
      attended: document.getElementById('edit_attended').checked,
    };
  
    try {
      const res = await fetch(`/api/sessions/edit/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(updatedData),
      });
  
      if (res.ok) {
        alert('✅ تم تحديث الجلسة بنجاح');
        await loadSessionsForEdit();
      } else {
        alert('❌ حدث خطأ أثناء التحديث');
      }
    } catch (error) {
      console.error(error);
      alert('❌ فشل الاتصال بالخادم');
    }
  });
  
  window.addEventListener('DOMContentLoaded', loadSessionsForEdit);
  
  // دالة تنسيق التاريخ
  function formatDate(dateStr) {
    const date = new Date(dateStr);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }