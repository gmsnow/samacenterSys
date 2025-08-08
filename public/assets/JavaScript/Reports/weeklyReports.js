document.addEventListener("DOMContentLoaded", () => {
    fetch('/api/weeklyReport')
      .then(res => res.json())
      .then(data => {
        // تحديث فترة الأسبوع
        document.getElementById("week-range").innerText = `من ${data.startDate} إلى ${data.endDate}`;
  
        // حساب الإجماليات
        const totalIncome = data.sessions.reduce((sum, s) => sum + parseFloat(s.price || 0), 0);
        const totalAdvance = data.advances.reduce((sum, a) => sum + parseFloat(a.amount_numeric || 0), 0);
        const totalExpense = data.expenses.reduce((sum, e) => sum + parseFloat(e.amount_numeric || 0), 0);
  
        // تحديث القيم في البطاقات
        document.getElementById("income-total").innerText = `${totalIncome.toLocaleString()} ريال`;
        document.getElementById("advance-total").innerText = `${totalAdvance.toLocaleString()} ريال`;
        document.getElementById("expense-total").innerText = `${totalExpense.toLocaleString()} ريال`;
  
        // تحديث جدول الجلسات
        const incomeTable = document.getElementById("income-table");
        data.sessions.forEach(session => {
          const row = document.createElement("li");
          row.classList.add("table-row");
          const date = new Date(session.session_date).toISOString().split('T')[0];
  
          row.innerHTML = `
            <div class="col col-2" data-label="اسم المريض">${session.name}</div>
            <div class="col col-2" data-label="نوع الخدمة">${session.session_type}</div>
            <div class="col col-2" data-label="سعر الخدمة">${parseFloat(session.price).toLocaleString()} ريال</div>
            <div class="col col-2" data-label="الملاحظات">${session.notes || ''}</div>
            <div class="col col-2" data-label="التاريخ">${date}</div>
          `;
          incomeTable.appendChild(row);
        });
  
        // جدول السلف
        const advanceTable = document.getElementById("advance-table");
        data.advances.forEach(advance => {
          const row = document.createElement("li");
          row.classList.add("table-row");
          const date = new Date(advance.advance_date).toISOString().split('T')[0];
  
          row.innerHTML = `
            <div class="col col-2" data-label="الاسم">${advance.full_name}</div>
            <div class="col col-2" data-label="القسم">${advance.dept}</div>
            <div class="col col-2" data-label="المبلغ">${parseFloat(advance.amount_numeric).toLocaleString()} ريال</div>
            <div class="col col-2" data-label="كتابةً">${advance.amount_text}</div>
            <div class="col col-2" data-label="التاريخ">${date}</div>
          `;
          advanceTable.appendChild(row);
        });
  
        // جدول المصروفات
        const expenseTable = document.getElementById("expense-table");
        data.expenses.forEach(expense => {
          const row = document.createElement("li");
          row.classList.add("table-row");
          const date = new Date(expense.expense_date).toISOString().split('T')[0];
  
          row.innerHTML = `
            <div class="col col-3" data-label="النوع">${expense.expense_type}</div>
            <div class="col col-3" data-label="المبلغ">${parseFloat(expense.amount_numeric).toLocaleString()} ريال</div>
            <div class="col col-3" data-label="كتابةً">${expense.amount_text}</div>
            <div class="col col-3" data-label="التاريخ">${date}</div>
          `;
          expenseTable.appendChild(row);
        });
      })
      .catch(err => {
        console.error("❌ خطأ في تحميل التقرير الأسبوعي:", err);
      });
  });

  document.getElementById("download-pdf").addEventListener("click", () => {
    window.open("http://localhost:1337/api/reports/week-pdf", "_blank");
  });