document.addEventListener('DOMContentLoaded', async () => {
    try {
      const res = await fetch('/api/monthlyReport'); // تأكد من أن هذا المسار موجود في السيرفر
      const data = await res.json();


  
document.getElementById("month-range").innerText = `من ${data.startDate} إلى ${data.endDate}`;
      // ========== تعبئة المجموعات ==========
      const incomeTotal = data.sessions.reduce((sum, s) => sum + parseFloat(s.price), 0);
      const advanceTotal = data.advances.reduce((sum, a) => sum + parseFloat(a.amount_numeric), 0);
      const expenseTotal = data.expenses.reduce((sum, e) => sum + parseFloat(e.amount_numeric), 0);

      document.getElementById('income-total').textContent = `${incomeTotal.toLocaleString()} ريال`;
      document.getElementById('advance-total').textContent = `${advanceTotal.toLocaleString()} ريال`;
      document.getElementById('expense-total').textContent = `${expenseTotal.toLocaleString()} ريال`;

      // ========== تعبئة جدول الدخل ==========
      const incomeTable = document.getElementById('income-table');
      data.sessions.forEach(s => {
        const row = document.createElement('li');
        row.className = 'table-row';
        row.innerHTML = `
          <div class="col col-2" data-label="اسم المريض">${s.name}</div>
          <div class="col col-2" data-label="نوع الخدمة">${s.session_type}</div>
          <div class="col col-2" data-label="السعر">${parseFloat(s.price).toLocaleString()} ريال</div>
          <div class="col col-2" data-label="الملاحظات">${s.notes || ''}</div>
          <div class="col col-2" data-label="التاريخ">${new Date(s.session_date).toLocaleDateString('ar-EG')}</div>
        `;
        incomeTable.appendChild(row);
      });

      // ========== تعبئة جدول السلف ==========
      const advanceTable = document.getElementById('advance-table');
      data.advances.forEach(a => {
        const row = document.createElement('li');
        row.className = 'table-row';
        row.innerHTML = `
          <div class="col col-2" data-label="الاسم">${a.full_name}</div>
          <div class="col col-2" data-label="القسم">${a.dept}</div>
          <div class="col col-2" data-label="المبلغ">${parseFloat(a.amount_numeric).toLocaleString()} ريال</div>
          <div class="col col-2" data-label="كتابةً">${a.amount_text}</div>
          <div class="col col-2" data-label="التاريخ">${new Date(a.advance_date).toLocaleDateString('ar-EG')}</div>
        `;
        advanceTable.appendChild(row);
      });

      // ========== تعبئة جدول المصروفات ==========
      const expenseTable = document.getElementById('expense-table');
      data.expenses.forEach(e => {
        const row = document.createElement('li');
        row.className = 'table-row';
        row.innerHTML = `
          <div class="col col-3" data-label="النوع">${e.expense_type}</div>
          <div class="col col-3" data-label="المبلغ">${parseFloat(e.amount_numeric).toLocaleString()} ريال</div>
          <div class="col col-3" data-label="كتابةً">${e.amount_text}</div>
          <div class="col col-3" data-label="التاريخ">${new Date(e.expense_date).toLocaleDateString('ar-EG')}</div>
        `;
        expenseTable.appendChild(row);
      });

    } catch (err) {
      console.error('حدث خطأ أثناء جلب التقرير:', err);
      alert('تعذر تحميل التقرير الشهري');
    }
  });

  document.getElementById("download-pdf").addEventListener("click", () => {
    window.open("http://localhost:1337/api/reports/month-pdf", "_blank");
  });