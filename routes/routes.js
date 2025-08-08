const express = require('express');
const app = express();
const http = require('http');

const server = http.createServer(app);
// ✨ هذه السطر مهم جداً لتحليل بيانات JSON القادمة من POST requests
app.use(express.json());
const cors = require('cors');
// ✅ تحليل بيانات x-www-form-urlencoded (مثل forms من المتصفح)
app.use(express.urlencoded({ extended: true }));

const router = express.Router();
const Controller = require('../controllers/Controller');
const ControllerOPR = require('../controllers/ControllerOPR');
const modelAddAppointment = require('../models/Appointment/addAppointment');
const modelShowsAppointment = require('../models/Appointment/showsAppointment')
const modelAddPatients = require('../models/Patients/addPatients');
const modelsShowPatients = require('../models/Patients/showPatients');
const modelsSessions = require('../models/Patients/sessions');
const modelsEmployees = require('../models/Attendance and departure/Attendance');
const modelsAdvance = require('../models/Advance/showAdvance');
const modelsMessages = require('../models/messages/messages');
const setupWebSocket = require('../models/messages/ws.server');
//Get requst
router.get('/', Controller.login);
router.get('/dashboard', Controller.routes);
router.get('/addAppointments', Controller.addAppointments);
router.get('/showsAppointment', Controller.showAppointments);
router.get('/addPatient', Controller.addPatient);
router.get('/showPatient', Controller.showPatient);
router.get('/sessions', Controller.PhysicalTherapySessions);
router.get('/patientsFiles', Controller.patientsFiles);
router.get('/employesFiles', Controller.employesFiles);
router.get('/Advance', Controller.Advance);
router.get('/allAdvance', Controller.allAdvance);
router.get('/addExpenses', Controller.addExpenses);
router.get('/showsExpenses', Controller.showsExpenses);
router.get('/dailyReport', Controller.dailyReport);
router.get('/weekReport', Controller.weekReport);
router.get('/mounthReport', Controller.mounthReport);
router.get('/Attendance', Controller.Attendance);
router.get('/leave', Controller.leave);
router.get('/messages', Controller.messages);




//Post requst
router.post('/api/login', ControllerOPR.login);
router.post('/addAppointments',modelAddAppointment.addAppointments)
router.post('/addPatientPhysicalTherapy',modelAddPatients.addPatientPhysicalTherapy)
router.post('/addPatientFeeding',modelAddPatients.addPatientFeeding)
router.post('/api/attendance',modelsEmployees.attendance)
router.post('/api/attendance/checkout',modelsEmployees.checkout)
router.post('/sessions', ControllerOPR.createSession);
router.post('/api/advances', ControllerOPR.addAdvance);
router.post('/api/expenses', ControllerOPR.addExpenses);
router.post('/api/checkUser', ControllerOPR.checkUser);








//API requst 
router.get('/api/appointment',ControllerOPR.showAppointments)
router.get('/api/appointmentDaily',ControllerOPR.appointmentDaily)
router.get('/api/PhysicalTherapy',ControllerOPR.showPhysicalTherapy)
router.get('/api/PatientFeeding',ControllerOPR.showPatientFeeding)
router.get('/api/sessions',ControllerOPR.sessions)
router.get('/api/sessionsDaily',ControllerOPR.sessionsDaily)
router.get('/api/appointment/:id', ControllerOPR.showAppointmentsById)
router.get('/api/patients/:id', ControllerOPR.showPatientsById)
router.get('/api/dailyPatientscount', ControllerOPR.dailyPatientscount)
router.get('/api/weeklyPatientscount', ControllerOPR.weeklyPatientscount)
router.get('/api/monthlyPatientCount', ControllerOPR.monthlyPatientCount)
router.get('/api/dailyIncome', ControllerOPR.dailyIncome)
router.get('/api/completed', ControllerOPR.completed)
router.get('/api/in_progress', ControllerOPR.in_progress)
router.get('/api/negative', ControllerOPR.negative)
router.get('/api/employes', ControllerOPR.employes)
router.get('/api/doctors', ControllerOPR.doctors)
router.get('/api/advance', ControllerOPR.advance)
router.get('/api/expenses', ControllerOPR.expenses)
router.get('/api/expenses/:id', ControllerOPR.getExpenseById);
router.get('/api/weeklyIncome', ControllerOPR.weeklyIncome);
router.get('/api/today-patients', ControllerOPR.getTodayPatients);
router.get('/api/finance-summary', ControllerOPR.expensesDailyReports);
router.get('/api/daily-income-details', ControllerOPR.getDailyIncomeDetails);
router.get('/api/daily-advances', ControllerOPR.getDailyAdvances);
router.get('/api/daily-expenses', ControllerOPR.getDailyExpenses);
router.get('/api/weeklyReport', ControllerOPR.getWeeklyReport);
router.get('/api/monthlyReport', ControllerOPR.getMonthReport);



//print
router.get('/api/patients/:id/download', ControllerOPR.downloadPatientPdf);
router.get('/api/employes/:id/download', ControllerOPR.downloadEmployeePdf);
router.get('/api/Attendancefile/:id/download', ControllerOPR.downloadAttendancePdf);
router.get('/api/reports/daily-pdf', ControllerOPR.downloadDailyPdf);
router.get('/api/reports/week-pdf', ControllerOPR.downloadWeeklyPdf);
router.get('/api/reports/month-pdf', ControllerOPR.downloadMonthlyPdf);







//put requst
router.put('/api/appointment/:id', modelShowsAppointment.updateAppointment);
router.put('/api/patients/:id', modelsShowPatients.updatePatient);
router.put('/api/sessions/:id', modelsSessions.updateSessionStatus);
router.put('/api/sessions/edit/:id', modelsSessions.updateSession);
router.put('/api/appointment/:id/attendance', modelShowsAppointment.attendanceStatus);
router.put('/api/advances/:id', modelsAdvance.advancesEdit);
router.put('/api/attendance/edit', modelsEmployees.attendanceEdit);




//message
router.get('/api/messages', modelsMessages.message)
setupWebSocket(server);
  // WebSocket: استقبال وإرسال الرسائل


// delete requst
router.delete('/api/appointment/:id', modelShowsAppointment.deleteAppointment);
router.delete('/api/patients/:id', modelsShowPatients.deletePatient);
router.delete('/api/patients/:id', modelsShowPatients.deletePatient);
router.delete('/api/attendance', modelsEmployees.deleteAttendanceRecord);
router.delete('/api/advances/:id', ControllerOPR.advanceseDelete);
router.delete('/api/expenses/:id', ControllerOPR.deleteExpense);
module.exports = router;
