window.addEventListener('load', () => {
    fetch('http://localhost:1337/api/expenses')
  .then(response => response.json())
  .then(data => {
    if (!Array.isArray(data)) {
      throw new Error(data.error || 'البيانات غير متوقعة');
    }

    const tbody = document.getElementById('expensesTableBody');
    tbody.innerHTML = '';

    data.forEach((expense, index) => {
        const dateOnly = expense.expense_date.split('T')[0];
        const row = `
          <tr>
            <td>${index + 1}</td>
            <td>${expense.expense_type}</td>
            <td>${expense.amount_numeric}</td>
            <td>${expense.amount_text}</td>
            <td>${dateOnly}</td>
            <td>${expense.notes || ''}</td>
            <td>
              <button class="btn btn-sm btn-warning" onclick="openEditExpenseModal(${expense.id})">✏️ تعديل</button>
              <button class="btn btn-sm btn-danger" onclick="openDeleteExpenseModal(${expense.id}, '${expense.expense_type}')">🗑️ حذف</button>
            </td>
          </tr>
        `;
        tbody.insertAdjacentHTML('beforeend', row);
      });
  })
  .catch(err => {
    console.error('Fetch expenses error:', err);
    alert('فشل في تحميل المصروفات');
  });

  });
  function openEditExpenseModal(id) {
    fetch(`http://localhost:1337/api/expenses/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('فشل في تحميل المصروف');
        return res.json();
      })
      .then(expense => {
        document.getElementById('editExpenseId').value = expense.id;
        document.getElementById('editExpenseType').value = expense.expense_type;
        document.getElementById('editAmountNum').value = expense.amount_numeric;
        document.getElementById('editAmountText').value = expense.amount_text;
        document.getElementById('editExpenseDate').value = expense.expense_date.split('T')[0];
        document.getElementById('editNotes').value = expense.notes || '';
  
        document.getElementById('editExpenseModal').style.display = 'block';
      })
      .catch(err => {
        console.error('Error loading expense:', err);
        alert('فشل في تحميل بيانات المصروف');
      });
  }
  
  function closeEditExpenseModal() {
    document.getElementById('editExpenseModal').style.display = 'none';
  }

  let deleteExpenseId = null;

function openDeleteExpenseModal(id, expenseType) {
  deleteExpenseId = id;
  document.getElementById('deleteExpenseInfo').textContent = `نوع المصروف: ${expenseType}`;
  document.getElementById('deleteExpenseModal').style.display = 'flex';
}

document.getElementById('confirmDeleteBtn').addEventListener('click', async () => {
    if (!deleteExpenseId) return;
  
    try {
      const response = await fetch(`http://localhost:1337/api/expenses/${deleteExpenseId}`, {
        method: 'DELETE',
      });
  
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Response not OK: ${response.status} - ${errorText}`);
      }
  
      const result = await response.json();
      alert(result.message || 'تم حذف المصروف بنجاح');
      location.reload();
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('حدث خطأ أثناء حذف المصروف');
    }
  });