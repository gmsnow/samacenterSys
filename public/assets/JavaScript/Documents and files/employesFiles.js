function fetchEmployees() {
    fetch('http://localhost:1337/api/employes')
      .then(res => res.json())
      .then(employees => {
        renderEmployeeFiles(employees);
      })
      .catch(err => {
        console.error('فشل في جلب بيانات الموظفين:', err);
        alert('حدث خطأ أثناء تحميل بيانات الموظفين');
      });
  }

  function renderEmployeeFiles(employees) {
    const tbody = document.getElementById('employeesTable');
    tbody.innerHTML = '';

    employees.forEach(employee => {
      const {
        id,
        name,
        speacial,
        phone,    
        department
      } = employee;

      const fileName = name.trim().replace(/\s+/g, '_');

      const row = `
        <tr>
          <td>${name || ''}</td>
          <td>${speacial || ''}</td>
          <td>${phone || ''}</td>
          <td>${department || ''}</td>
          <td>
            <a href="http://localhost:1337/api/employes/${id}/download" 
              class="btn btn-success btn-lg" 
              target="_blank" 
              rel="noopener noreferrer">
              ⬇️ تنزيل ملف الموظف
            </a>
            <a href="http://localhost:1337/api/Attendancefile/${id}/download" 
              class="btn btn-secondary btn-lg" 
              target="_blank" 
              rel="noopener noreferrer">
              ⬇️ تنزيل ورقه الحضور والانصراف 
            </a>
          </td>
        </tr>
      `;
      tbody.insertAdjacentHTML('beforeend', row);
    });

    // ✅ ضع فلتر البحث بعد ملء الجدول
    const searchEmployees = document.getElementById('searchEmployees');
    searchEmployees.addEventListener('keyup', function () {
      const value = this.value.trim().toLowerCase();
      const employeeRows = document.querySelectorAll('#employeesTable tr');
      employeeRows.forEach(row => {
        const rowText = row.textContent.toLowerCase();
        row.style.display = rowText.includes(value) ? '' : 'none';
      });
    });
  }

  window.addEventListener('load', fetchEmployees);