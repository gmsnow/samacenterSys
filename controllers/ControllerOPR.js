const appointmentsModel = require('../models/Appointment/addAppointment');
const  showAppointments  = require('../models/Appointment/showsAppointment');
const  showPatient  = require('../models/Patients/showPatients');
const  sessionsModel  = require('../models/Patients/sessions');
const  employeesModel  = require('../models/Documents and files/EmployesFIles');
const  advancesModel  = require('../models/Advance/addAdvance');
const  advancesShowModel  = require('../models/Advance/showAdvance');
const  expensesModel  = require('../models/Expenses/addExpenses');
const  expensesShowModel  = require('../models/Expenses/showExpenses');
const  expensesDailyReports  = require('../models/Reports/dailyReports');
const reportModel = require('../models/Reports/weeklyReport');
const reportMothModel = require('../models/Reports/mounthReport');
const login = require('../models/login/login');


exports.login = async (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ success: false, message: 'الاسم وكلمة المرور مطلوبان' });
  }

  try {
    const user = await login.findUserByName(name, password);

    if (!user) {
      return res.status(401).json({ success: false, message: 'بيانات الدخول غير صحيحة' });
    }

    // تسجيل دخول ناجح
    res.status(200).json({ success: true, message: 'تم تسجيل الدخول بنجاح' });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'حدث خطأ في السيرفر' });
  }
};

//appointment
exports.addAppointments = async (req, res) => {
    try {  // <=== تحقق من هذه السطر
      const newAppointment = await appointmentsModel.insertAppointment(req.body);
      res.status(201).json({ message: 'تمت إضافة الموعد بنجاح', data: newAppointment });
    } catch (error) {
      console.error('Error adding appointment:', error);
      res.status(500).json({ message: 'حدث خطأ أثناء إضافة الموعد' });
    }
  };

exports.showAppointments = async (req, res) => {
  try {
    const appointments = await showAppointments.showAppointments();
    res.json(appointments);
  } catch (error) {
    console.error('Failed to get appointments:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.appointmentDaily = async (req, res) => {
  try {
    const appointmentDaily = await showAppointments.appointmentDaily();
    res.json(appointmentDaily);
  } catch (error) {
    console.error('Failed to get appointmentDaily:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.showAppointmentsById = async (req, res) => {
  try {
    const appointment = await showAppointments.getAppointmentById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error) {
    console.error('Failed to get appointment:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};





//patients
exports.showPhysicalTherapy = async (req, res) => {
  try {
    const PhysicalTherapy = await showPatient.PhysicalTherapy();
    res.json(PhysicalTherapy);
  } catch (error) {
    console.error('Failed to get PhysicalTherapy:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.showPatientFeeding = async (req, res) => {
  try {
    const PhysicalTherapy = await showPatient.PatientFeeding();
    res.json(PhysicalTherapy);
  } catch (error) {
    console.error('Failed to get PatientFeeding:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.showPatientsById = async (req, res) => {
  try {
    const tableName = req.query.type;
    const getPatientByIdFromTable = await showPatient.getPatientByIdFromTable(req.params.id,tableName);
    if (!getPatientByIdFromTable) {
      return res.status(404).json({ error: 'showPatientsById not found' });
    }
    res.json(getPatientByIdFromTable);
  } catch (error) {
    console.error('Failed to get getPatientByIdFromTable:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


exports.sessions = async (req, res) => {
  try {
    const sessions = await sessionsModel.sessions();
    res.json(sessions);
  } catch (err) {
    console.error('Failed to get sessions:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.createSession = async (req, res) => {
  try {
    const session = await sessionsModel.insertSession(req.body);
    res.status(201).json({ message: 'تم حفظ الجلسة', session });
  } catch (err) {
    console.error('Error saving session:', err);
    res.status(500).json({ error: 'خطأ أثناء حفظ الجلسة' });
  }
};
//###################

exports.dailyPatientscount = async (req, res) => {
  try {
    const dailyPatientscount = await showPatient.dailyPatientscount();
    res.json(dailyPatientscount);
  } catch (error) {
    console.error('Failed to get dailyPatientscount:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.getTodayPatients = async (req, res) => {
  try {
    const getTodayPatients = await showPatient.getTodayPatients();
    res.json(getTodayPatients);
  } catch (error) {
    console.error('Failed to get getTodayPatients:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.sessionsDaily = async (req, res) => {
  try {
    await sessionsModel.sessionsDaily(req, res);
  } catch (error) {
    console.error('خطأ في sessionsDaily من ControllerOPR:', error);
    res.status(500).json({ error: 'فشل في تنفيذ الطلب' });
  }
};
exports.weeklyPatientscount = async (req, res) => {
  try {
    const weeklyPatientscount = await showPatient.weeklyPatientscount();
    res.json(weeklyPatientscount);
  } catch (error) {
    console.error('Failed to get weeklyPatientscount:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.monthlyPatientCount = async (req, res) => {
  try {
    const monthlyPatientCount = await showPatient.monthlyPatientCount();
    res.json(monthlyPatientCount);
  } catch (error) {
    console.error('Failed to get monthlyPatientCount:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.dailyIncome = async (req, res) => {
  try {
    const dailyIncome = await showPatient.dailyIncome();
    res.json(dailyIncome);
  } catch (error) {
    console.error('Failed to get dailyIncome:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
 
exports.weeklyIncome = async (req, res) => {
  try {
    const weeklyIncome = await showPatient.weeklyIncome();
    res.json(weeklyIncome);
  } catch (error) {
    console.error('Failed to get weeklyIncome :', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.completed = async (req, res) => {
  try {
    const completed = await sessionsModel.completedThisMonth();
    if (!completed) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(completed);
  } catch (error) {
    console.error('Failed to get completed:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.in_progress = async (req, res) => {
  try {
    const in_progress = await sessionsModel.in_progressThisMonth();
    if (!in_progress) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(in_progress);
  } catch (error) {
    console.error('Failed to get in_progress:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.negative = async (req, res) => {
  try {
    const negative = await sessionsModel.negativeThisMonth();
    if (!negative) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(negative);
  } catch (error) {
    console.error('Failed to get negative:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};





///employees
exports.employes = async (req, res) => {
  try {
    const employes = await employeesModel.employes();
    if (!employes) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(employes);
  } catch (error) {
    console.error('Failed to get employes:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.doctors = async (req, res) => {
  try {
    const doctors = await employeesModel.doctors();
    if (!doctors) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(doctors);
  } catch (error) {
    console.error('Failed to get doctors:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.attendanceEdit = async (req, res) => {
  try {
    const attendanceEdit = await employeesModel.attendanceEdit();
    if (!attendanceEdit) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(attendanceEdit);
  } catch (error) {
    console.error('Failed to get attendanceEdit:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
exports.messageEmp = async (req, res) => {
  try {
    const messageEmp = await employeesModel.messageEmp();
    if (!messageEmp) {
      return res.status(404).json({ error: 'completed not found' });
    }
    res.json(messageEmp);
  } catch (error) {
    console.error('Failed to get messageEmp:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


const pool2 = require('../DB Connection/users/usersConnection'); 
exports.checkUser = async (req, res) => {
  try {
    const { username, password } = req.body;  // هنا استخراج المتغيرات

    if (!username || !password) {
      return res.status(400).json({ success: false, message: "يرجى إدخال اسم المستخدم وكلمة المرور" });
    }

    const result = await pool2.query(
      'SELECT * FROM users WHERE name = $1 AND password = $2',
      [username, password]
    );

    if (result.rows.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false, message: "اسم المستخدم أو كلمة المرور غير صحيحة" });
    }
  } catch (error) {
    console.error('Failed to check user:', error);
    res.status(500).json({ success: false, message: "خطأ في الخادم الداخلي" });
  }
};





//advance

exports.addAdvance = async (req, res) => {
  try {
    const advanceData = req.body;  // استقبل بيانات السلفة من طلب العميل

    const addAdvance = await advancesModel.addAdvances(advanceData);

    if (!addAdvance) {
      return res.status(404).json({ error: 'فشل في حفظ السلفة' });
    }

    res.json({ message: 'تم حفظ السلفة بنجاح' });
  } catch (error) {
    console.error('Failed to add advance:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
};
exports.advance = async (req, res) => {
  try {
    const advances = await advancesShowModel.getAllAdvances();

    if (!advances || advances.length === 0) {
      return res.status(404).json({ error: 'لا توجد سلف لعرضها' });
    }

    res.json(advances);  // أرجع البيانات هنا
  } catch (error) {
    console.error('Failed to show advance:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
};



exports.advanceseDelete =  async (req, res) => {
  const id = req.params.id;

  try {
    const result = await advancesShowModel.deleteAdvanceById(id);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'السلفة غير موجودة' });
    }
    res.json({ message: 'تم حذف السلفة بنجاح' });
  } catch (err) {
    console.error('Error deleting advance:', err);
    res.status(500).json({ message: 'حدث خطأ في الخادم' });
  }
}



//Expenses
exports.addExpenses = async (req, res) => {
  const { expenseType, amountNum, amountText, expenseDate, notes } = req.body;

  try {
    await expensesModel.addExpenses({ expenseType, amountNum, amountText, expenseDate, notes });
    res.status(200).json({ message: '✅ تم إضافة المصروف بنجاح' });
  } catch (err) {
    console.error('❌ Error adding expense:', err);
    res.status(500).json({ message: '❌ فشل في إضافة المصروف' });
  }
}
exports.expenses = async (req, res) => {
  try {
    const getAllExpenses = await expensesShowModel.getAllExpenses();

    if (!getAllExpenses || getAllExpenses.length === 0) {
      return res.status(404).json({ error: 'لا توجد مصروفات لعرضها' });
    }

    res.json(getAllExpenses); // إرسال النتيجة إلى الواجهة
  } catch (error) {
    console.error('Failed to show expenses:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
};
exports.getExpenseById = async (req, res) => {
  const id = req.params.id;

  try {
    const expense = await expensesShowModel.getExpenseById(id);

    if (!expense) {
      return res.status(404).json({ error: 'المصروف غير موجود' });
    }

    res.json(expense); // إرسال المصروف المطلوب فقط
  } catch (error) {
    console.error('Failed to get expense by ID:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
};

exports.deleteExpense = async (req, res) => {
  const id = req.params.id;
  try {
    await expensesShowModel.deleteExpenseById(id);
    res.json({ message: 'تم حذف المصروف بنجاح' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ message: 'حدث خطأ أثناء حذف المصروف' });
  }
};


//reports
exports.expensesDailyReports = async (req,res) =>{
  try {
    const getFinanceSummary = await expensesDailyReports.getTodaySummary();

    if (!getFinanceSummary || getFinanceSummary.length === 0) {
      return res.status(404).json({ error: 'لا توجد مصروفات لعرضها' });
    }

    res.json(getFinanceSummary); // إرسال النتيجة إلى الواجهة
  } catch (error) {
    console.error('Failed to show getFinanceSummary:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
}
exports.getDailyIncomeDetails = async (req,res) =>{
  try {
    const getDailyIncomeDetail = await expensesDailyReports.getDailyIncomeDetails();

    if (!getDailyIncomeDetail || getDailyIncomeDetail.length === 0) {
      return res.status(404).json({ error: 'لا توجد مصروفات لعرضها' });
    }

    res.json(getDailyIncomeDetail); // إرسال النتيجة إلى الواجهة
  } catch (error) {
    console.error('Failed to show getDailyIncomeDetail:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
}
exports.getDailyAdvances = async (req,res) =>{
  try {
    const getDailyAdvances = await expensesDailyReports.getDailyAdvances();

    if (!getDailyAdvances || getDailyAdvances.length === 0) {
      return res.status(404).json({ error: 'لا توجد مصروفات لعرضها' });
    }

    res.json(getDailyAdvances); // إرسال النتيجة إلى الواجهة
  } catch (error) {
    console.error('Failed to show getDailyAdvances:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
}
exports.getDailyExpenses = async (req,res) =>{
  try {
    const getDailyExpenses = await expensesDailyReports.getDailyExpenses();

    if (!getDailyExpenses || getDailyExpenses.length === 0) {
      return res.status(404).json({ error: 'لا توجد مصروفات لعرضها' });
    }

    res.json(getDailyExpenses); // إرسال النتيجة إلى الواجهة
  } catch (error) {
    console.error('Failed to show getDailyExpenses:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
}

exports.getWeeklyReport = async (req, res) => {
  try {
    const reportData = await reportModel.getWeeklyReportData();

    res.status(200).json(reportData);
  } catch (err) {
    console.error("❌ Error getting weekly report:", err);
    res.status(500).json({ message: 'حدث خطأ أثناء جلب بيانات التقرير الأسبوعي' });
  }
};
exports.getMonthReport = async (req, res) => {
  try {
    const reportData = await reportMothModel.getMonthlyReport();
    res.status(200).json(reportData);
  } catch (err) {
    console.error("❌ Error getting monthly report:", err);
    res.status(500).json({ message: 'حدث خطأ أثناء جلب بيانات التقرير الشهري' });
  }
};















const fs = require('fs');
const path = require('path');
const fontkit = require('fontkit');
const { PDFDocument, rgb } = require('pdf-lib');

// المسارات
const formImagePath = path.join(__dirname, '../forma.jpg');

const arabicFontPath = path.join(__dirname, '../fonts/TheYearofTheCamel-ExtraBold.otf');


// استدعاء الدالة العامة للحصول على بيانات المريض
const { getPatientByIdFromTable } = require('../models/Patients/showPatients');

exports.downloadPatientPdf = async (req, res) => {
  const { id } = req.params;
  const { type } = req.query;

  if (!['addPatientPhysicalTherapy', 'addPatientFeeding'].includes(type)) {
    return res.status(400).json({ error: 'نوع الجدول غير صالح' });
  }

  try {
    const patient = await getPatientByIdFromTable(id, type);
    if (!patient) return res.status(404).json({ error: 'المريض غير موجود' });

    // تحميل الخلفية والخط
    const bgImageBytes = fs.readFileSync(formImagePath);
    const fontBytes = fs.readFileSync(arabicFontPath);

    // إنشاء مستند PDF
    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const backgroundImage = await pdfDoc.embedJpg(bgImageBytes);
    const customFont = await pdfDoc.embedFont(fontBytes);

    const page = pdfDoc.addPage([backgroundImage.width, backgroundImage.height]);
    page.drawImage(backgroundImage, {
      x: 0,
      y: 0,
      width: backgroundImage.width,
      height: backgroundImage.height,
    });

    // تحديد البيانات
    const {
      id: patientId,
      fullname,
      age,
      sex,
      speacial,
      phone,
      dates
    } = patient;

    const fontSize = 13;
    const drawRtlText = (text, x, y) => {
      page.drawText(text || '---', {
        x,
        y,
        size: fontSize,
        font: customFont,
        color: rgb(0, 0, 0),
      });
    };

    const dateOnly = dates instanceof Date
    ? dates.toISOString().split('T')[0]
    : (typeof dates === 'string' ? dates.split('T')[0] : '---');
  

    // رسم البيانات (حسب تنسيق الصورة)
    drawRtlText(fullname, 400, 820);
    drawRtlText(age, 70, 820);
    drawRtlText(sex, 150, 820);
    drawRtlText(phone, 330, 790);
    drawRtlText(speacial, 153, 790);
    drawRtlText(dateOnly, 460, 790);
    drawRtlText(String(patientId), 55, 790);

    // حفظ وإرسال الملف
    const pdfBytes = await pdfDoc.save();
    const filename = `${fullname?.trim().replace(/\s+/g, '_') || 'Patient'}_${id}.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(Buffer.from(pdfBytes));

  } catch (err) {
    console.error('Error generating patient PDF:', err);
    res.status(500).json({ error: 'فشل في توليد الملف' });
  }
};





//employes




const { getEmployeeById } = require('../models/Documents and files/EmployesFIles');

const emploesImagePath = path.join(__dirname, '../employees.jpg');
exports.downloadEmployeePdf = async (req, res) => {
  const { id } = req.params;

  try {
    const employee = await getEmployeeById(id);
    if (!employee) return res.status(404).json({ error: 'الموظف غير موجود' });

    const bgImageBytes = fs.readFileSync(emploesImagePath);
    const fontBytes = fs.readFileSync(arabicFontPath);

    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const backgroundImage = await pdfDoc.embedJpg(bgImageBytes);
    const customFont = await pdfDoc.embedFont(fontBytes);

    const page = pdfDoc.addPage([backgroundImage.width, backgroundImage.height]);
    page.drawImage(backgroundImage, {
      x: 0,
      y: 0,
      width: backgroundImage.width,
      height: backgroundImage.height,
    });

    const {
      id: empId,
      name,
      speacial,
      phone,
      notinalnum,
      salary,
      department,
    } = employee;

    const blue = rgb(0, 0.2, 0.6); // لون أزرق

    // دالة لكتابة نص
    const drawText = (text, x, y, size = 16, color = blue) => {
      page.drawText(text || '—', {
        x,
        y,
        size,
        font: customFont,
        color,
      });
    };

    // ✳️ طباعة البيانات
    drawText(`الاسم: ${name}`, 680, 420, 24); // الاسم بخط أكبر
    drawText(`الوظيفة: ${speacial}`,760, 330,20);
    drawText(`${phone}`, 820, 110);
    drawText(`القسم: ${department}`,150, 120,20);

    const pdfBytes = await pdfDoc.save();
    const filename = `موظف_${name?.trim().replace(/\s+/g, '_') || 'موظف'}_${id}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(Buffer.from(pdfBytes));

  } catch (err) {
    console.error('Error generating employee PDF:', err);
    res.status(500).json({ error: 'فشل في توليد ملف الموظف' });
  }
};


const { getEmployeeAttendance } = require('../models/Documents and files/EmployesFIles');

const attendanceImagePath = path.join(__dirname, '../Attendance.jpg');


exports.downloadAttendancePdf = async (req, res) => {
  const { id } = req.params;

  try {
    const { name,speacial, records } = await getEmployeeAttendance(id);
    console.log(records);
    if (!records || records.length === 0) {
      console.log(records);
      return res.status(404).json({ error: 'لا توجد سجلات حضور للموظف' });
    }

    const bgImageBytes = fs.readFileSync(attendanceImagePath);
    const fontBytes = fs.readFileSync(arabicFontPath);

    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const backgroundImage = await pdfDoc.embedJpg(bgImageBytes);
    const customFont = await pdfDoc.embedFont(fontBytes);

    const page = pdfDoc.addPage([backgroundImage.width, backgroundImage.height]);
    page.drawImage(backgroundImage, {
      x: 0,
      y: 0,
      width:backgroundImage.width,
      height:backgroundImage.height,
    });
    const drawText = (text, x, y, size = 20, color = rgb(0, 0.2, 0.6)) => {
      page.drawText(text || '—', {
        x,
        y,
        size,
        font: customFont,
        color,
      });
    };
    const formatDate = (dateObj) => {
      const day = String(dateObj.getDate()).padStart(2, '0');
      const month = String(dateObj.getMonth() + 1).padStart(2, '0');
      const year = dateObj.getFullYear();
      return `${day}-${month}-${year}`;
    };
    drawText(`${name}`, 850, 1670, 24); 
    drawText(`${speacial}`, 250, 1670, 24); 


    const daysToRender = [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
      11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30
    ];
    
    let y = 1530;
    const printedDates = new Set(); // لتتبع التواريخ المطبوعة
    
    daysToRender.forEach(day => {
      const record = records.find(row => {
        const dateObj = new Date(row.date);
        const formatted = dateObj.toISOString().split('T')[0]; // YYYY-MM-DD
        return dateObj.getDate() === day && !printedDates.has(formatted);
      });
    
      if (record) {
        const d = new Date(record.date);
        const formattedDate = d.toISOString().split('T')[0];
        printedDates.add(formattedDate); // منع الطباعة المكررة
    console.log(record);
        drawText(` ${formatDate(d)}`, 1015, y, 24);
        drawText(` ${record.status}`, 850, y, 24);
        drawText(` ${record.time_in || '—'}`, 630, y, 24);
        drawText(` ${record.time_out || '—'}`, 400, y, 24);
        const signText = record.sign === true || record.sign === 'true' ? ' تم التوقيع' : ' لم يتم التوقيع';
drawText(signText, 150, y, 24);
        y -= 50;
      }
    });
   
    const pdfBytes = await pdfDoc.save();
    const filename = `ورقة_الحضور_${name?.trim().replace(/\s+/g, '_')}_${id}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(Buffer.from(pdfBytes));

  } catch (err) {
    console.error('Error generating attendance PDF:', err);
    res.status(500).json({ error: 'فشل في توليد ملف الحضور والانصراف' });
  }
};

const poolPatients = require('../DB Connection/Patients/patientConnection');
const poolMoney = require('../DB Connection/Advance/advanceConnection');









exports.downloadDailyPdf = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
    console.log(today);
    const [patients, advances, expenses] = await Promise.all([
      poolPatients.query(
        `SELECT name, session_type, price, notes, session_date 
         FROM sessions 
         WHERE session_date::date = $1
         ORDER BY id DESC 
         LIMIT 20`, 
        [today]
      ),
      poolMoney.query(
        `SELECT full_name, dept, amount_numeric, amount_text, advance_date, advance_time 
         FROM advances 
         WHERE advance_date::date = $1
         ORDER BY id DESC 
         LIMIT 20`, 
        [today]
      ),
      poolMoney.query(
        `SELECT expense_type, amount_numeric, amount_text, expense_date 
         FROM expenses 
         WHERE expense_date::date = $1
         ORDER BY id DESC 
         LIMIT 20`, 
        [today]
      ),
    ]);
    

    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const page = pdfDoc.addPage([600, 1100]); // ارتفاع أكبر للسماح بمساحات إضافية

    // قراءة الخط المخصص
    const fontBytes = fs.readFileSync(path.join(__dirname, '../fonts/TheYearofTheCamel-ExtraBold.otf'));
    const font = await pdfDoc.embedFont(fontBytes);
    const fontSize = 10;

    // --- إضافة الصورة ---
    const logoPath = path.join(__dirname, '../PDF-IMG/samaA.png');
    const logoImageBytes = fs.readFileSync(logoPath);

    // تحقق من نوع الصورة: هنا مثال لـ PNG (لو JPG غير استخدم embedJpg)
    const logoImage = await pdfDoc.embedPng(logoImageBytes);

    const logoDims = logoImage.scale(0.60); // تصغير الصورة بنسبة 15%
    const logoX = (600 - logoDims.width) / 2; // توسيط الصورة عرضياً
    const logoY = 1050; // مكان الصورة من الأعلى (مناسبة مع ارتفاع الصفحة 1100)

    page.drawImage(logoImage, {
      x: logoX,
      y: logoY,
      width: logoDims.width,
      height: logoDims.height,
    });


    const logo2Path = path.join(__dirname, '../PDF-IMG/شعار المركز 2.png');
    const logo2Bytes = fs.readFileSync(logo2Path);
    const logo2Image = await pdfDoc.embedPng(logo2Bytes); // لو JPG استعمل embedJpg
    const logo2Dims = logo2Image.scale(0.20); // حجم أصغر مثلاً
    const logo2X = (80 - logo2Dims.width) / 2;  // توسيط عرضياً
    const logo2Y = 1030; // تحت الصورة الأولى بمسافة 20px
    
    page.drawImage(logo2Image, {
      x: logo2X,
      y: logo2Y,
      width: logo2Dims.width,
      height: logo2Dims.height,
    });
    // --- دالة رسم الجدول ---
    const drawTable = (data, columns, title, startY) => {
      let y = startY;
      const xStart = 30;
      const tableWidth = 540;
      const colWidth = tableWidth / columns.length;
      const rowHeight = 25;

      // رسم عنوان التقرير (مرفوع 30 بيكسل وموسّط)
      const titleWidth = font.widthOfTextAtSize(title, 16);
      page.drawText(title, {
        x: (600 - titleWidth) / 2,
        y: y + 15,
        font,
        size: 16,
        color: rgb(0.1, 0.1, 0.4),
      });
      y -= rowHeight;

      // رسم خلفية رأس الجدول (فاتحة)
      page.drawRectangle({
        x: xStart,
        y: y - 5,
        width: tableWidth,
        height: rowHeight,
        color: rgb(0.9, 0.9, 0.9),
      });

      // رسم حدود الرأس باللون الأزرق الداكن
      page.drawRectangle({
        x: xStart,
        y: y - 5,
        width: tableWidth,
        height: rowHeight,
        borderColor: rgb(0.1, 0.1, 0.4),
        borderWidth: 1,
      });

      // كتابة عناوين الأعمدة بالخط العريض واللون الأزرق الداكن، وموضوعة بالمنتصف داخل كل عمود
    // كتابة عناوين الأعمدة بالخط العريض واللون الأزرق الداكن، وموضوعة بالمنتصف داخل كل عمود
columns.forEach((col, i) => {
  const colTextWidth = font.widthOfTextAtSize(col, 12);
  const x = xStart + colWidth * i + (colWidth - colTextWidth) / 2;
  page.drawText(col, {
    x,
    y,
    font,
    size: 12,
    color: rgb(0.1, 0.1, 0.4),
  });
});

// إضافة خطوط عمودية بين الأعمدة في رأس الجدول
for (let i = 0; i <= columns.length; i++) {
  const lineX = xStart + colWidth * i;
  const lineYTop = y + rowHeight;
  const lineYBottom = y - 5;
  page.drawLine({
    start: { x: lineX, y: lineYTop },
    end: { x: lineX, y: lineYBottom },
    thickness: 1,
    color: rgb(0.1, 0.1, 0.4),
  });
}

y -= rowHeight;
      // رسم الصفوف مع تظليل متناوب (كل صف ثاني بلون فاتح جدا)
      data.forEach((row, rowIndex) => {
        if (rowIndex % 2 === 1) {
          page.drawRectangle({
            x: xStart,
            y: y - 5,
            width: tableWidth,
            height: rowHeight,
            color: rgb(0.95, 0.95, 0.95),
          });
        }

        // كتابة بيانات الصف مع محاذاة الاسم لليمين، وباقي الأعمدة في المنتصف
        row.forEach((cell, i) => {
          const cellText = cell.toString();

          if (i === 0) {
            // محاذاة النص لليمين في العمود الأول (الاسم)
            const textWidth = font.widthOfTextAtSize(cellText, fontSize);
            const x = xStart + colWidth * (i + 1) - textWidth - 5;

            page.drawText(cellText, {
              x,
              y,
              font,
              size: fontSize,
              color: rgb(0, 0, 0),
            });
          } else {
            // توسيط النص في الأعمدة الأخرى
            const textWidth = font.widthOfTextAtSize(cellText, fontSize);
            const x = xStart + colWidth * i + (colWidth - textWidth) / 2;

            page.drawText(cellText, {
              x,
              y,
              font,
              size: fontSize,
              color: rgb(0, 0, 0),
            });
          }

          // رسم حدود الخلايا
          page.drawRectangle({
            x: xStart + colWidth * i,
            y: y - 5,
            width: colWidth,
            height: rowHeight,
            borderColor: rgb(0.8, 0.8, 0.8),
            borderWidth: 0.5,
          });
        });

        y -= rowHeight;
      });

      return y - 15; // مساحة إضافية أسفل الجدول قبل الجدول التالي
    };

    // نبدأ تحت الصورة مباشرة (الصورة عند y=1070، والصفحة ارتفاعها 1100)
    // فالمساحة المتبقية للجدول تكون حوالي 1020 أو أقل
    let currentY = 1020;

    // 👨‍⚕️ جدول المرضى
    const patientData = patients.rows.map(p => [
      p.session_date?.toISOString().split('T')[0] || '',
      p.price.toString(),
      p.notes || '',
      p.session_type,
      p.name,
    ]);
    currentY = drawTable(patientData, ['التاريخ', 'السعر', 'ملاحظات', 'النوع', 'الاسم'], 'تقرير المرضى', currentY);

    // 💰 جدول السلف
    const advanceData = advances.rows.map(a => [
      a.advance_time,
      a.advance_date?.toISOString().split('T')[0] || '',
      a.amount_numeric.toString(),
      a.dept,
      a.full_name,
    ]);
    currentY = drawTable(advanceData, ['الوقت', 'التاريخ', 'المبلغ', 'القسم', 'الاسم'], 'تقارير السلف', currentY);

    // 💸 جدول المصروفات
    const expenseData = expenses.rows.map(e => [
      e.expense_date?.toISOString().split('T')[0] || '',
      e.amount_text,
      e.amount_numeric.toString(),
      e.expense_type,
    ]);
    drawTable(expenseData, ['النوع', 'المبلغ', 'كتابةً', 'التاريخ'], 'تقارير المصروفات', currentY);

    const pdfBytes = await pdfDoc.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename=report.pdf');
    res.send(pdfBytes);
  } catch (err) {
    console.error("❌ Error generating PDF report:", err);
    res.status(500).json({ message: "حدث خطأ أثناء توليد التقرير" });
  }
};










exports.downloadWeeklyPdf = async (req, res) => {
  try {
    // حساب بداية ونهاية الأسبوع الحالي (مثلاً الأحد إلى السبت)
    const now = new Date();

    // حساب يوم الأحد الماضي كبداية الأسبوع
    const dayOfWeek = now.getDay(); // 0=الأحد ... 6=السبت
    const diffToSunday = dayOfWeek; // الأحد = 0
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - diffToSunday);
    startOfWeek.setHours(0, 0, 0, 0);

    // نهاية الأسبوع: السبت (6 أيام بعد الأحد)
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    // استعلام البيانات الأسبوعية
    const [patients, advances, expenses] = await Promise.all([
      poolPatients.query(
        `SELECT name, session_type, price, notes, session_date
         FROM sessions
         WHERE session_date >= $1 AND session_date <= $2
         ORDER BY session_date DESC
         LIMIT 100`, // حد 100 لتفادي حجم كبير جدا
        [startOfWeek, endOfWeek]
      ),
      poolMoney.query(
        `SELECT full_name, dept, amount_numeric, amount_text, advance_date, advance_time
         FROM advances
         WHERE advance_date >= $1 AND advance_date <= $2
         ORDER BY advance_date DESC
         LIMIT 100`,
        [startOfWeek, endOfWeek]
      ),
      poolMoney.query(
        `SELECT expense_type, amount_numeric, amount_text, expense_date
         FROM expenses
         WHERE expense_date >= $1 AND expense_date <= $2
         ORDER BY expense_date DESC
         LIMIT 100`,
        [startOfWeek, endOfWeek]
      ),
    ]);

    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const page = pdfDoc.addPage([600, 1100]); // ارتفاع أكبر للسماح بمساحات إضافية

    // قراءة الخط المخصص
    const fontBytes = fs.readFileSync(path.join(__dirname, '../fonts/TheYearofTheCamel-ExtraBold.otf'));
    const font = await pdfDoc.embedFont(fontBytes);
    const fontSize = 10;

    // --- إضافة الصورة ---
    const logoPath = path.join(__dirname, '../PDF-IMG/samaA.png');
    const logoImageBytes = fs.readFileSync(logoPath);

    // تحقق من نوع الصورة: هنا مثال لـ PNG (لو JPG غير استخدم embedJpg)
    const logoImage = await pdfDoc.embedPng(logoImageBytes);

    const logoDims = logoImage.scale(0.60); // تصغير الصورة بنسبة 15%
    const logoX = (600 - logoDims.width) / 2; // توسيط الصورة عرضياً
    const logoY = 1050; // مكان الصورة من الأعلى (مناسبة مع ارتفاع الصفحة 1100)

    page.drawImage(logoImage, {
      x: logoX,
      y: logoY,
      width: logoDims.width,
      height: logoDims.height,
    });


    const logo2Path = path.join(__dirname, '../PDF-IMG/شعار المركز 2.png');
    const logo2Bytes = fs.readFileSync(logo2Path);
    const logo2Image = await pdfDoc.embedPng(logo2Bytes); // لو JPG استعمل embedJpg
    const logo2Dims = logo2Image.scale(0.20); // حجم أصغر مثلاً
    const logo2X = (80 - logo2Dims.width) / 2;  // توسيط عرضياً
    const logo2Y = 1030; // تحت الصورة الأولى بمسافة 20px
    
    page.drawImage(logo2Image, {
      x: logo2X,
      y: logo2Y,
      width: logo2Dims.width,
      height: logo2Dims.height,
    });
    // --- دالة رسم الجدول ---
    const drawTable = (data, columns, title, startY) => {
      let y = startY;
      const xStart = 30;
      const tableWidth = 540;
      const colWidth = tableWidth / columns.length;
      const rowHeight = 25;

      // رسم عنوان التقرير (مرفوع 30 بيكسل وموسّط)
      const titleWidth = font.widthOfTextAtSize(title, 16);
      page.drawText(title, {
        x: (600 - titleWidth) / 2,
        y: y + 15,
        font,
        size: 16,
        color: rgb(0.1, 0.1, 0.4),
      });
      y -= rowHeight;

      // رسم خلفية رأس الجدول (فاتحة)
      page.drawRectangle({
        x: xStart,
        y: y - 5,
        width: tableWidth,
        height: rowHeight,
        color: rgb(0.9, 0.9, 0.9),
      });

      // رسم حدود الرأس باللون الأزرق الداكن
      page.drawRectangle({
        x: xStart,
        y: y - 5,
        width: tableWidth,
        height: rowHeight,
        borderColor: rgb(0.1, 0.1, 0.4),
        borderWidth: 1,
      });

      // كتابة عناوين الأعمدة بالخط العريض واللون الأزرق الداكن، وموضوعة بالمنتصف داخل كل عمود
    // كتابة عناوين الأعمدة بالخط العريض واللون الأزرق الداكن، وموضوعة بالمنتصف داخل كل عمود
columns.forEach((col, i) => {
  const colTextWidth = font.widthOfTextAtSize(col, 12);
  const x = xStart + colWidth * i + (colWidth - colTextWidth) / 2;
  page.drawText(col, {
    x,
    y,
    font,
    size: 12,
    color: rgb(0.1, 0.1, 0.4),
  });
});

// إضافة خطوط عمودية بين الأعمدة في رأس الجدول
for (let i = 0; i <= columns.length; i++) {
  const lineX = xStart + colWidth * i;
  const lineYTop = y + rowHeight;
  const lineYBottom = y - 5;
  page.drawLine({
    start: { x: lineX, y: lineYTop },
    end: { x: lineX, y: lineYBottom },
    thickness: 1,
    color: rgb(0.1, 0.1, 0.4),
  });
}

y -= rowHeight;
      // رسم الصفوف مع تظليل متناوب (كل صف ثاني بلون فاتح جدا)
      data.forEach((row, rowIndex) => {
        if (rowIndex % 2 === 1) {
          page.drawRectangle({
            x: xStart,
            y: y - 5,
            width: tableWidth,
            height: rowHeight,
            color: rgb(0.95, 0.95, 0.95),
          });
        }

        // كتابة بيانات الصف مع محاذاة الاسم لليمين، وباقي الأعمدة في المنتصف
        row.forEach((cell, i) => {
          const cellText = cell.toString();

          if (i === 0) {
            // محاذاة النص لليمين في العمود الأول (الاسم)
            const textWidth = font.widthOfTextAtSize(cellText, fontSize);
            const x = xStart + colWidth * (i + 1) - textWidth - 5;

            page.drawText(cellText, {
              x,
              y,
              font,
              size: fontSize,
              color: rgb(0, 0, 0),
            });
          } else {
            // توسيط النص في الأعمدة الأخرى
            const textWidth = font.widthOfTextAtSize(cellText, fontSize);
            const x = xStart + colWidth * i + (colWidth - textWidth) / 2;

            page.drawText(cellText, {
              x,
              y,
              font,
              size: fontSize,
              color: rgb(0, 0, 0),
            });
          }

          // رسم حدود الخلايا
          page.drawRectangle({
            x: xStart + colWidth * i,
            y: y - 5,
            width: colWidth,
            height: rowHeight,
            borderColor: rgb(0.8, 0.8, 0.8),
            borderWidth: 0.5,
          });
        });

        y -= rowHeight;
      });

      return y - 15; // مساحة إضافية أسفل الجدول قبل الجدول التالي
    };

    // نبدأ تحت الصورة مباشرة (الصورة عند y=1070، والصفحة ارتفاعها 1100)
    // فالمساحة المتبقية للجدول تكون حوالي 1020 أو أقل
    let currentY = 1020;

    // 👨‍⚕️ جدول المرضى
    const patientData = patients.rows.map(p => [
      p.session_date?.toISOString().split('T')[0] || '',
      p.price.toString(),
      p.notes || '',
      p.session_type,
      p.name,
    ]);
    currentY = drawTable(patientData, ['التاريخ', 'السعر', 'ملاحظات', 'النوع', 'الاسم'], 'تقرير المرضى', currentY);

    // 💰 جدول السلف
    const advanceData = advances.rows.map(a => [
      a.advance_time,
      a.advance_date?.toISOString().split('T')[0] || '',
      a.amount_numeric.toString(),
      a.dept,
      a.full_name,
    ]);
    currentY = drawTable(advanceData, ['الوقت', 'التاريخ', 'المبلغ', 'القسم', 'الاسم'], 'تقارير السلف', currentY);

    // 💸 جدول المصروفات
    const expenseData = expenses.rows.map(e => [
      e.expense_date?.toISOString().split('T')[0] || '',
      e.amount_text,
      e.amount_numeric.toString(),
      e.expense_type,
    ]);
    drawTable(expenseData, ['النوع', 'المبلغ', 'كتابةً', 'التاريخ'], 'تقارير المصروفات', currentY);

    const pdfBytes = await pdfDoc.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename=report.pdf');
    res.send(pdfBytes);
  } catch (err) {
    console.error("❌ Error generating PDF report:", err);
    res.status(500).json({ message: "حدث خطأ أثناء توليد التقرير" });
  }
};







exports.downloadMonthlyPdf = async (req, res) => {
  try {
    // تحديد بداية ونهاية الشهر الحالي
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0 = يناير

    // بداية الشهر (اليوم 1 في منتصف الليل)
    const startOfMonth = new Date(year, month, 1, 0, 0, 0);

    // نهاية الشهر (آخر يوم من الشهر الحالي، 23:59:59)
    const endOfMonth = new Date(year, month + 1, 0, 23, 59, 59);

    // استعلام البيانات الشهرية
    const [patients, advances, expenses] = await Promise.all([
      poolPatients.query(
        `SELECT name, session_type, price, notes, session_date
         FROM sessions
         WHERE session_date >= $1 AND session_date <= $2
         ORDER BY session_date DESC
         LIMIT 100`,
        [startOfMonth, endOfMonth]
      ),
      poolMoney.query(
        `SELECT full_name, dept, amount_numeric, amount_text, advance_date, advance_time
         FROM advances
         WHERE advance_date >= $1 AND advance_date <= $2
         ORDER BY advance_date DESC
         LIMIT 100`,
        [startOfMonth, endOfMonth]
      ),
      poolMoney.query(
        `SELECT expense_type, amount_numeric, amount_text, expense_date
         FROM expenses
         WHERE expense_date >= $1 AND expense_date <= $2
         ORDER BY expense_date DESC
         LIMIT 100`,
        [startOfMonth, endOfMonth]
      ),
    ]);

    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const page = pdfDoc.addPage([600, 1100]); // ارتفاع الصفحة

    // تحميل الخط المخصص
    const fontBytes = fs.readFileSync(path.join(__dirname, '../fonts/TheYearofTheCamel-ExtraBold.otf'));
    const font = await pdfDoc.embedFont(fontBytes);
    const fontSize = 10;

    // إضافة الصور (الشعارات)
    const logoPath = path.join(__dirname, '../PDF-IMG/samaA.png');
    const logoImageBytes = fs.readFileSync(logoPath);
    const logoImage = await pdfDoc.embedPng(logoImageBytes);
    const logoDims = logoImage.scale(0.60);
    const logoX = (600 - logoDims.width) / 2;
    const logoY = 1050;

    page.drawImage(logoImage, {
      x: logoX,
      y: logoY,
      width: logoDims.width,
      height: logoDims.height,
    });

    const logo2Path = path.join(__dirname, '../PDF-IMG/شعار المركز 2.png');
    const logo2Bytes = fs.readFileSync(logo2Path);
    const logo2Image = await pdfDoc.embedPng(logo2Bytes);
    const logo2Dims = logo2Image.scale(0.20);
    const logo2X = (80 - logo2Dims.width) / 2;
    const logo2Y = 1030;

    page.drawImage(logo2Image, {
      x: logo2X,
      y: logo2Y,
      width: logo2Dims.width,
      height: logo2Dims.height,
    });

    // دالة رسم الجدول (نفس الدالة في كودك)
    const drawTable = (data, columns, title, startY) => {
      let y = startY;
      const xStart = 30;
      const tableWidth = 540;
      const colWidth = tableWidth / columns.length;
      const rowHeight = 25;

      // رسم عنوان التقرير
      const titleWidth = font.widthOfTextAtSize(title, 16);
      page.drawText(title, {
        x: (600 - titleWidth) / 2,
        y: y + 15,
        font,
        size: 16,
        color: rgb(0.1, 0.1, 0.4),
      });
      y -= rowHeight;

      // خلفية رأس الجدول
      page.drawRectangle({
        x: xStart,
        y: y - 5,
        width: tableWidth,
        height: rowHeight,
        color: rgb(0.9, 0.9, 0.9),
      });

      // حدود الرأس
      page.drawRectangle({
        x: xStart,
        y: y - 5,
        width: tableWidth,
        height: rowHeight,
        borderColor: rgb(0.1, 0.1, 0.4),
        borderWidth: 1,
      });

      // عناوين الأعمدة
      columns.forEach((col, i) => {
        const colTextWidth = font.widthOfTextAtSize(col, 12);
        const x = xStart + colWidth * i + (colWidth - colTextWidth) / 2;
        page.drawText(col, {
          x,
          y,
          font,
          size: 12,
          color: rgb(0.1, 0.1, 0.4),
        });
      });

      // خطوط رأس الجدول العمودية
      for (let i = 0; i <= columns.length; i++) {
        const lineX = xStart + colWidth * i;
        const lineYTop = y + rowHeight;
        const lineYBottom = y - 5;
        page.drawLine({
          start: { x: lineX, y: lineYTop },
          end: { x: lineX, y: lineYBottom },
          thickness: 1,
          color: rgb(0.1, 0.1, 0.4),
        });
      }

      y -= rowHeight;

      // رسم الصفوف مع التظليل المتناوب
      data.forEach((row, rowIndex) => {
        if (rowIndex % 2 === 1) {
          page.drawRectangle({
            x: xStart,
            y: y - 5,
            width: tableWidth,
            height: rowHeight,
            color: rgb(0.95, 0.95, 0.95),
          });
        }

        // كتابة بيانات الصف
        row.forEach((cell, i) => {
          const cellText = cell.toString();

          if (i === 0) {
            // محاذاة العمود الأول (لليمين)
            const textWidth = font.widthOfTextAtSize(cellText, fontSize);
            const x = xStart + colWidth * (i + 1) - textWidth - 5;

            page.drawText(cellText, {
              x,
              y,
              font,
              size: fontSize,
              color: rgb(0, 0, 0),
            });
          } else {
            // توسيط باقي الأعمدة
            const textWidth = font.widthOfTextAtSize(cellText, fontSize);
            const x = xStart + colWidth * i + (colWidth - textWidth) / 2;

            page.drawText(cellText, {
              x,
              y,
              font,
              size: fontSize,
              color: rgb(0, 0, 0),
            });
          }

          // حدود الخلايا
          page.drawRectangle({
            x: xStart + colWidth * i,
            y: y - 5,
            width: colWidth,
            height: rowHeight,
            borderColor: rgb(0.8, 0.8, 0.8),
            borderWidth: 0.5,
          });
        });

        y -= rowHeight;
      });

      return y - 15; // مسافة قبل الجدول التالي
    };

    // بدء الرسم أسفل الصور
    let currentY = 1020;

    // بيانات المرضى (الجلسات)
    const patientData = patients.rows.map(p => [
      p.session_date?.toISOString().split('T')[0] || '',
      p.price.toString(),
      p.notes || '',
      p.session_type,
      p.name,
    ]);
    currentY = drawTable(patientData, ['التاريخ', 'السعر', 'ملاحظات', 'النوع', 'الاسم'], 'تقارير المرضى', currentY);

    // بيانات السلف
    const advanceData = advances.rows.map(a => [
      a.advance_time,
      a.advance_date?.toISOString().split('T')[0] || '',
      a.amount_numeric.toString(),
      a.dept,
      a.full_name,
    ]);
    currentY = drawTable(advanceData, ['الوقت', 'التاريخ', 'المبلغ', 'القسم', 'الاسم'], 'تقارير السلف', currentY);

    // بيانات المصروفات
    const expenseData = expenses.rows.map(e => [
      e.expense_date?.toISOString().split('T')[0] || '',
      e.amount_text,
      e.amount_numeric.toString(),
      e.expense_type,
    ]);
    drawTable(expenseData, ['النوع', 'المبلغ', 'كتابةً', 'التاريخ'], 'تقارير المصروفات', currentY);

    const pdfBytes = await pdfDoc.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename=monthly_report.pdf');
    res.send(pdfBytes);
  } catch (err) {
    console.error("❌ Error generating monthly PDF report:", err);
    res.status(500).json({ message: "حدث خطأ أثناء توليد التقرير الشهري" });
  }
};