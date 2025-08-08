let advancesData = [];  // to store all data once fetched
let editModal;

window.addEventListener('load', () => {
  editModal = document.getElementById('editAdvanceModal');

  const tbody = document.getElementById('showAdvanceDynamic');

  fetch('http://localhost:1337/api/advance')
    .then(response => response.json())
    .then(data => {
      advancesData = data;  // save it globally
      tbody.innerHTML = '';

      data.forEach(e => {
        const dateOnly = e.advance_date.split('T')[0];
        const row = `
          <tr>
            <td>${e.id}</td>
            <td>${e.full_name}</td>
            <td>${e.dept}</td>
            <td>${e.amount_numeric}</td>
            <td>${e.amount_text}</td>
            <td>${dateOnly}</td>
            <td>${e.advance_time}</td>
            <td>
              <button class="btn btn-sm btn-warning" onclick="editAdvance(${e.id})">تعديل</button>
              <button class="btn btn-sm btn-danger" onclick="openDeleteModal(${e.id}, '${e.full_name}')">حذف</button>
            </td>
          </tr>
        `;
        tbody.insertAdjacentHTML('beforeend', row);
      });
    });
});

// Show edit modal and fill inputs without fetching again
function editAdvance(id) {
  const adv = advancesData.find(a => a.id === id);
  if (!adv) {
    alert('بيانات السلفة غير موجودة');
    return;
  }

  document.getElementById('editId').value = adv.id;
  document.getElementById('editFullName').value = adv.full_name;
  document.getElementById('editDept').value = adv.dept;
  document.getElementById('editAmountNUM').value = adv.amount_numeric;
  document.getElementById('editAmountNotNum').value = adv.amount_text;
  document.getElementById('editDate').value = adv.advance_date.split('T')[0];
  document.getElementById('editTime').value = adv.advance_time;

  // Show modal by changing display style
  document.getElementById('editAdvanceModal').style.display = 'block';
}

function closeEditModal() {
  document.getElementById('editAdvanceModal').style.display = 'none';
}


document.getElementById('editAdvanceForm').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const id = document.getElementById('editId').value;
  
    const data = {
      fullName: document.getElementById('editFullName').value,
      dept: document.getElementById('editDept').value,
      amountNUM: Number(document.getElementById('editAmountNUM').value),
      amountNotNum: document.getElementById('editAmountNotNum').value,
      date: document.getElementById('editDate').value,
      time: document.getElementById('editTime').value,
    };
  
    try {
      const response = await fetch(`http://localhost:1337/api/advances/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
  
      if (!response.ok) {
        throw new Error('Failed to update advance');
      }
  
      const result = await response.json();
      alert(result.message || 'تم التعديل بنجاح');
  
      closeEditModal();
  
      // Optionally, reload or update the table:
      location.reload();
    } catch (error) {
      console.error('Error updating advance:', error);
      alert('حدث خطأ أثناء تحديث السلفة');
    }
  });

  let deleteId = null;

function openDeleteModal(id, fullName) {
  deleteId = id;
  const info = document.getElementById('deleteAdvanceInfo');
  info.textContent = `السلفة للموظف: ${fullName}`;
  document.getElementById('deleteAdvanceModal').style.display = 'block';
}

function closeDeleteModal() {
  document.getElementById('deleteAdvanceModal').style.display = 'none';
  deleteId = null;
}

// Attach event listener to confirm delete button
document.getElementById('confirmDeleteBtn').addEventListener('click', async () => {
  if (!deleteId) return;

  try {
    const response = await fetch(`http://localhost:1337/api/advances/${deleteId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete advance');

    const result = await response.json();
    alert(result.message || 'تم حذف السلفة بنجاح');
    closeDeleteModal();
    location.reload();
  } catch (error) {
    console.error('Error deleting advance:', error);
    alert('فشل في حذف السلفة');
  }
});