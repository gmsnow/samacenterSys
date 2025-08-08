document.addEventListener("DOMContentLoaded", () => {
    // تحميل قائمة الموظفين
    fetch("http://localhost:1337/api/employes")
      .then(res => res.json())
      .then(employees => {
        const select = document.getElementById("employee_id");
        const select1 = document.getElementById("employee_id_checkout");
        const select2 = document.getElementById("edit_employee_id");
        const select3 = document.getElementById("delete_employee_id");
  
        employees.forEach(emp => {
          const opt1 = document.createElement("option");
          opt1.value = emp.id;
          opt1.textContent = emp.name;
          select.appendChild(opt1);
  
          const opt2 = document.createElement("option");
          opt2.value = emp.id;
          opt2.textContent = emp.name;
          select1.appendChild(opt2);

          const opt3 = document.createElement("option");
          opt3.value = emp.id;
          opt3.textContent = emp.name;
          select2.appendChild(opt3);
          
          const opt4 = document.createElement("option");
          opt4.value = emp.id;
          opt4.textContent = emp.name;
          select3.appendChild(opt4);
        });
        
      })
      .catch(err => {
        console.error("خطأ في تحميل الموظفين:", err);
        alert("حدث خطأ أثناء تحميل قائمة الموظفين");
      });
  
    // ✅ نموذج الحضور
    const attendanceForm = document.getElementById("attendance-form");
    if (attendanceForm) {
      attendanceForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const sign = document.querySelector('input[name="sign"]:checked')?.value === "true";
        const data = {
          employee_id: document.getElementById("employee_id").value,
          status: document.getElementById("status").value,
          date: document.getElementById("date").value,
          time: document.getElementById("time").value,
          note: document.getElementById("note").value,
          sign
        };
  console.log(data);
        try {
          const response = await fetch("http://localhost:1337/api/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
          });
  
          if (response.ok) {
            alert("✅ تم تسجيل الحضور");
            attendanceForm.reset();
          } else {
            const err = await response.json();
            alert("❌ فشل في التسجيل: " + (err.message || "خطأ غير معروف"));
          }
        } catch (error) {
          console.error("خطأ في الحضور:", error);
          alert("⚠️ فشل الاتصال بالسيرفر");
        }
      });
    }
  
    // ✅ نموذج الانصراف
    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
      checkoutForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = {
          employee_id: document.getElementById("employee_id_checkout").value,
          date: document.getElementById("dates").value,
          time_out: document.getElementById("time_out").value,
        };
        
        try {
          const response = await fetch("http://localhost:1337/api/attendance/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
          });
  
          if (response.ok) {
            const result = await response.json();
            alert(result.message || "✅ تم تسجيل الانصراف");
            checkoutForm.reset();
          } else {
            const err = await response.json();
            alert("❌ فشل في تسجيل الانصراف: " + (err.error || "خطأ غير معروف"));
          }
        } catch (error) {
          console.error("خطأ في الانصراف:", error);
          alert("⚠️ فشل الاتصال بالسيرفر");
        }
      });
    }
  });
  
  document.getElementById("edit-form").addEventListener("submit", async (e) => {
    e.preventDefault();
  
    const form = e.target;
  
    const employeeId = form.querySelector("#edit_employee_id").value;
    const date = form.querySelector("#edit_date").value;
    const status = form.querySelector("#edit_status").value;
    const timeIn = form.querySelector("#edit_time").value;
    const timeOut = form.querySelector("#edit_time_out").value;
  
    // get checkbox checked state (true/false)
    const sign = form.querySelector("#sign_checkbox").checked;
  
    const data = {
      employee_id: employeeId,
      date,
      status,
      time_in: timeIn,
      time_out: timeOut,
      sign
    };
  
    console.log(data);
  
    try {
      const response = await fetch("http://localhost:1337/api/attendance/edit", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
  
      if (response.ok) {
        alert("✅ تم تعديل بيانات الحضور والانصراف بنجاح");
        document.getElementById("edit-form").reset();
      } else {
        const err = await response.json();
        alert("❌ فشل التعديل: " + (err.message || "حدث خطأ"));
      }
    } catch (err) {
      console.error("خطأ في التعديل:", err);
      alert("❌ حدث خطأ في الاتصال بالخادم");
    }
  });
  const deleteForm = document.getElementById("delete-form");
deleteForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const employee_id = document.getElementById("delete_employee_id").value;
  const date = document.getElementById("delete_date").value;
console.log(employee_id,date);
  try {
    const response = await fetch("http://localhost:1337/api/attendance", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ employee_id, date })
    });

    const result = await response.json();

    if (response.ok) {
      alert(result.message || "تم حذف السجل بنجاح");
      deleteForm.reset();
    } else {
      alert(result.error || "فشل في حذف السجل");
    }
  } catch (error) {
    console.error("فشل الاتصال بالسيرفر:", error);
    alert("حدث خطأ أثناء الاتصال بالخادم");
  }
});
