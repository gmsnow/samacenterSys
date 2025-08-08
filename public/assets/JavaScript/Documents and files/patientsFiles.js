function fetchPatientFiles() {
  Promise.all([
    fetch('http://localhost:1337/api/PhysicalTherapy').then(res => res.json()),
    fetch('http://localhost:1337/api/PatientFeeding').then(res => res.json())
  ])
  .then(([physical, feeding]) => {
    const allPatients = [
      ...physical.map(p => ({ ...p, speacial: 'علاج طبيعي' })),
      ...feeding.map(p => ({ ...p, speacial: 'تغذية' }))
    ];
    renderPatientFiles(allPatients);
  })
  .catch(err => {
    console.error('فشل في جلب بيانات المرضى:', err);
    alert('خطأ في تحميل الملفات');
  });
}

function renderPatientFiles(patients) {
  const tbody = document.getElementById('patientsTable');
  tbody.innerHTML = '';

  patients.forEach(patient => {
    const {
      id,
      fullname,
      age,
      sex,
      speacial,
      dates = '—' 
    } = patient;

    const fileName = fullname.trim().replace(/\s+/g, '_'); // استبدال الفراغات بشرطة سفلية
const dateOnly = patient.dates ? patient.dates.split('T')[0] : '';
    const row = `
      <tr>
        <td>${fullname}</td>
        <td>${age}</td>
        <td>${sex}</td>
        <td>${speacial}</td>
        <td>${dateOnly}</td>
        <td>
        <a href="http://localhost:1337/api/patients/${id}/download?type=${speacial === 'علاج طبيعي' ? 'addPatientPhysicalTherapy' : 'addPatientFeeding'}" 
        class="btn btn-success btn-lg" 
        target="_blank" 
        rel="noopener noreferrer">
        ⬇️ تنزيل ملف المريض
     </a>
        </td>
      </tr>
    `;
    tbody.insertAdjacentHTML('beforeend', row);
  });
}

window.addEventListener('load', fetchPatientFiles);