fetch('http://localhost:1337/api/finance-summary')
  .then(response => response.json())
  .then(data => {
    document.getElementById('daily-income-amount').textContent = 
      Number(data.total_income).toLocaleString('ar-EG') + ' ريال';

    document.getElementById('employee-advance-amount').textContent = 
      Number(data.total_advances).toLocaleString('ar-EG') + ' ريال';

    document.getElementById('expenses-amount').textContent = 
      Number(data.total_expenses).toLocaleString('ar-EG') + ' ريال';
  })
  .catch(error => {
    console.error('فشل في تحميل البيانات:', error);
  });


  fetch('http://localhost:1337/api/daily-income-details')
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById('daily-income-table');
    // حذف أي صفوف سابقة ما عدا رأس الجدول
    while (table.children.length > 1) {
      table.removeChild(table.lastChild);
    }

    data.forEach(item => {
      const row = document.createElement('li');
      row.className = 'table-row';
      row.innerHTML = `
        <div class="col col-2" data-label="اسم المريض">${item.patient_name || '--'}</div>
        <div class="col col-2" data-label="نوع الخدمة">${item.service_type || '--'}</div>
        <div class="col col-2" data-label="سعر الخدمة">${Number(item.price).toLocaleString('ar-EG')} ريال</div>
        <div class="col col-2" data-label="الملاحظات">${item.notes || '--'}</div>
        <div class="col col-2" data-label="التاريخ">${formatDate(item.dates)}</div>
      `;
      table.appendChild(row);
    });
  })
  .catch(error => {
    console.error('فشل في تحميل بيانات الدخل:', error);
  });

function formatDate(dateStr) {
  const date = new Date(dateStr);
  if (isNaN(date)) return '--';
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}



fetch('http://localhost:1337/api/daily-advances')
.then(res => res.json())
.then(data => {
  const table = document.getElementById('daily-income-table2');
  table.innerHTML = `
    <li class="table-header">
      <div class="col col-2">اسم الموظف</div>
      <div class="col col-2">القسم</div>
      <div class="col col-2">مبلغ السلفة</div>
      <div class="col col-2">التاريخ</div>
      <div class="col col-2">الوقت</div>
    </li>
  `;

  data.forEach(item => {
    const row = document.createElement('li');
    row.className = 'table-row';
    row.innerHTML = `
      <div class="col col-2" data-label="اسم الموظف">${item.full_name}</div>
      <div class="col col-2" data-label="القسم">${item.dept}</div>
      <div class="col col-2" data-label="مبلغ السلفة">${Number(item.amount_numeric).toLocaleString('ar-EG')} ريال</div>
      <div class="col col-2" data-label="التاريخ">${formatDate(item.advance_date)}</div>
      <div class="col col-2" data-label="الوقت">${item.advance_time || '--'}</div>
    `;
    table.appendChild(row);
  });
})
.catch(err => {
  console.error('فشل تحميل بيانات السلف:', err);
});

function formatDate(dateStr) {
const date = new Date(dateStr);
return `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
}


fetch('http://localhost:1337/api/daily-expenses') // تأكد من المسار الصحيح
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById('daily-income-table3');

    data.forEach(item => {
      const row = document.createElement('li');
      row.className = 'table-row';
      row.innerHTML = `
        <div class="col col-2" data-label="نوع المصروف">${item.expense_type}</div>
        <div class="col col-2" data-label="المبلغ بالأرقام">${Number(item.amount_numeric).toLocaleString('ar-EG')} ريال</div>
        <div class="col col-2" data-label="المبلغ بالكتابة">${item.amount_text || '--'}</div>
        <div class="col col-2" data-label="التاريخ">${formatDate(item.expense_date)}</div>
      `;
      table.appendChild(row);
    });
  })
  .catch(error => {
    console.error('فشل تحميل بيانات المصروفات:', error);
  });

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
}


document.getElementById("download-pdf-btn").addEventListener("click", () => {
  window.open("http://localhost:1337/api/reports/daily-pdf", "_blank");
});