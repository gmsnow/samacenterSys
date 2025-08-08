
const dailyPatientscount = document.querySelector('.daily-patients');
const weeklyPatientscount = document.querySelector('.weekly-patients');
const monthPatientscount = document.querySelector('.month-patients');
const dailyIncome = document.querySelector('.daily-income');
const complated = document.querySelector('.complated');
const in_progress = document.querySelector('.in_progress');
const negative = document.querySelector('.negative');
const appointment = document.querySelector('.appoint-table');

const urls = [
  'http://localhost:1337/api/dailyPatientscount',
  'http://localhost:1337/api/weeklyPatientscount',
  'http://localhost:1337/api/monthlyPatientCount',
  'http://localhost:1337/api/dailyIncome',
  'http://localhost:1337/api/completed',
  'http://localhost:1337/api/in_progress',
  'http://localhost:1337/api/negative',
  'http://localhost:1337/api/appointmentDaily',
  'http://localhost:1337/api/sessionsDaily',
//  'http://localhost:1337/api/weeklyIncome' 
];

Promise.all(urls.map(url =>
  fetch(url).then(response => {
    if (!response.ok) throw new Error(`Failed to fetch ${url}`);
    return response.json();
  })
))
.then(results => {
// console.log(results[9]);
  dailyPatientscount.innerHTML = String(results[0]);
  weeklyPatientscount.innerHTML = String(results[1]);
  monthPatientscount.innerHTML = String(results[2]);
  const dailyIncomeValue = Math.round(Number(results[3]) + Number(results[8].total_price));
dailyIncome.innerHTML = dailyIncomeValue.toLocaleString('en-US');
  complated.innerHTML = String(results[4].completed);
  in_progress.innerHTML = String(results[5].in_progress);
  negative.innerHTML = String(results[6].negative);
  const completedCount = results[4].percentage;
  if (completedCount !== undefined) {
    const completedBar = document.querySelector('.complated-bar');
    if (completedBar) {
      completedBar.style.width = completedCount + '%';
      completedBar.setAttribute('aria-valuenow', completedCount);
    }
  }

  const in_progressCount = results[5].percentage;
  console.log(in_progressCount);
  if (in_progressCount !== undefined) {
    const in_progressBar = document.querySelector('.in_progress-bar');
    if (in_progressBar) {
      in_progressBar.style.width = in_progressCount + '%';
      in_progressBar.setAttribute('aria-valuenow', in_progressCount);
    }
  }

  const negativeBarCount = results[6].percentage;
  if (negativeBarCount !== undefined) {
    const negativeBar = document.querySelector('.negative-bar');
    if (negativeBar) {
      negativeBar.style.width = negativeBarCount + '%';
      negativeBar.setAttribute('aria-valuenow', negativeBarCount);
    }
  }

  // Appointment Table
  let htmlAppointments = '';
  const appointments = results[7];

  if (Array.isArray(appointments)) {
    appointments.forEach(app => {
      const patientName = app.patient_name || '---';
      const doctor = app.doctor || '---';
      const appointment_date = app.appointment_date || '---'
      const status = app.attendance || '---';
      const isoDate = appointment_date;
      const date = new Date(isoDate);
      
      // استخراج اليوم والشهر والسنة
      const day = String(date.getUTCDate()).padStart(2, '0');
      const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // الأشهر تبدأ من 0
      const year = date.getUTCFullYear();
      
      const formatted = `${day}-${month}-${year}`;
      let badgeClass = 'bg-gradient-secondary';
      if (status === 'حضر') badgeClass = 'bg-gradient-success';
      else if (status === 'قيد الانتظار') badgeClass = 'bg-gradient-warning';
      else if (status === 'لم يحضر') badgeClass = 'bg-gradient-danger';

      htmlAppointments += `
        <tr>
          <td><h6 class="mb-0 text-sm">${patientName}</h6></td>
          <td><span class="text-xs font-weight-bold">${doctor}</span></td>
          <td class="text-center"><span class="text-xs font-weight-bold">${formatted}</span></td>
          <td class="text-center"><span class="badge badge-sm ${badgeClass}">${status}</span></td>
        </tr>
      `;
    });
  } else {
    htmlAppointments = '<tr><td colspan="4" class="text-center">لا توجد مواعيد</td></tr>';
  }

  appointment.innerHTML = htmlAppointments;
  fetch('http://localhost:1337/api/weeklyIncome')
  .then(res => res.json())
  .then(weeklyIncomes => {
    const container = document.getElementById('weekly-income-timeline');
    if (!container) return;

    container.innerHTML = ''; // إزالة المحتوى القديم

    let allHtml = '';

    weeklyIncomes.forEach(entry => {
      const dateObj = new Date(entry.date);
    
      // اسم اليوم (مثلاً Monday)
      const dayName = entry.day_name;
    
      // تنسيق التاريخ الكامل (مثلاً 30 يونيو 2025)
      const formattedDate = dateObj.toLocaleDateString('ar-EG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    
      const incomeStr = Number(entry.total_income).toLocaleString();
    
      allHtml += `
        <div class="timeline-block mb-3">
          <span class="timeline-step">
            <i class="ni ni-money-coins text-success text-gradient"></i>
          </span>
          <div class="timeline-content">
            <h6 class="text-dark text-sm font-weight-bold mb-0">${incomeStr}, ${dayName}</h6>
            <p class="text-secondary font-weight-bold text-xs mt-1 mb-0">${formattedDate}</p>
          </div>
        </div>
      `;
    });

    container.innerHTML = allHtml;
  })
  .catch(error => {
    console.error('Error fetching weekly income:', error);
  });

})
.catch(error => {
  console.error('Error fetching data:', error);
});




    



fetch('http://localhost:1337/api/weeklyIncome')
  .then(res => res.json())
  .then(weeklyIncomes => {
    const container = document.getElementById('weekly-income-timeline');
    if (!container) return;

    container.innerHTML = ''; // إزالة البيانات القديمة

    weeklyIncomes.forEach(entry => {
      const income = entry.total_income || 0;
      console.log(income)
      const day = entry.day_name.trim();
      const date = new Date(entry.date);
      const formattedDate = `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })}`;

      const html = `
        <div class="timeline-block mb-3">
          <span class="timeline-step">
            <i class="ni ni-money-coins text-success text-gradient"></i>
          </span>
          <div class="timeline-content">
            <h6 class="text-dark text-sm font-weight-bold mb-0">${income}, ${day}</h6>
            <p class="text-secondary font-weight-bold text-xs mt-1 mb-0">${formattedDate }</p>
          </div>
        </div>
      `;
      container.innerHTML += html;
    });
  })
  .catch(err => {
    console.error('فشل في تحميل الدخل الأسبوعي:', err);
  });
  fetch('http://localhost:1337/api/today-patients')
  .then(res => res.json())
  .then(patients => {
    const tbody = document.getElementById('patients-table-body');
    tbody.innerHTML = '';

    patients.forEach(p => {
      const row = document.createElement('tr');
      const formattedDate = formatDate(p.dates);
      row.innerHTML = `
        <td><h6 class="mb-0 text-sm">${p.fullname}</h6></td>
        <td class="text-center"><span class="text-xs font-weight-bold">${p.speacial || 'غير معروف'}</span></td>
        <td class="text-center"><span class="text-xs font-weight-bold">${formattedDate || '-'}</span></td>
        <td class="text-center"><span class="text-xs font-weight-bold">${p.age}</span></td>
      `;
      tbody.appendChild(row);
    });
  })
  .catch(error => {
    console.error('فشل في تحميل بيانات اليوم:', error);
  });

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    if (isNaN(date)) return '-';
  
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // الأشهر تبدأ من 0
    const year = date.getFullYear();
  
    return `${day}-${month}-${year}`;
  }
  
const greeting = document.getElementById('greeting');
const username = localStorage.getItem('username');
if (username) {
  document.getElementById('greeting').textContent = `Hi, ${username}`;
} else {
  document.getElementById('greeting').textContent = 'Welcome!';
}

const socket = new WebSocket(`ws://${window.location.hostname}:1337`);

socket.addEventListener('message', event => {
  const data = JSON.parse(event.data);
  console.log(data);
  if (data.type === 'new-message') {
    const counter = document.getElementById('message-counter');
    let current = parseInt(counter.textContent || '0');
    counter.textContent = current + 1;
  }
});


// Reset counter when dropdown is clicked
document.getElementById('dropdownMenuButton').addEventListener('click', () => {
  const counter = document.getElementById('message-counter');
  counter.style.display = 'none';
  counter.textContent = '0';
});