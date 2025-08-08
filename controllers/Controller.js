

exports.login = (req, res) => {
    res.render('login/login');
};
exports.routes = (req, res) => {
    res.render('dashboard');
};
exports.addAppointments = (req, res) => {
    res.render('Appointments/AddAppointments');
  };
exports.showAppointments = (req, res) => {
    res.render('Appointments/ShowsAppointment');
  };
exports.addPatient = (req, res) => {
    res.render('Patients/addPatient');
  };
  exports.showPatient = (req, res) => {
    res.render('Patients/showsPatients');
  };
  exports.PhysicalTherapySessions = (req, res) => {
      res.render('Patients/PhysicalTherapySessions');
    };
exports.patientsFiles = (req, res) => {
    res.render('Documents and files/patientsFiles');
  };
exports.employesFiles = (req, res) => {
    res.render('Documents and files/employesFiles');
  };
exports.Advance = (req, res) => {
    res.render('Advance/addAdvance');
  };
exports.allAdvance = (req, res) => {
    res.render('Advance/allAdvance');
  };
exports.addExpenses = (req, res) => {
    res.render('Expenses/addExpenses');
  };
exports.showsExpenses = (req, res) => {
    res.render('Expenses/showsExpenses');
  };
exports.dailyReport = (req, res) => {
    res.render('Reports/dailyReport');
  };
exports.weekReport = (req, res) => {
    res.render('Reports/weekReport');
  };
exports.mounthReport = (req, res) => {
    res.render('Reports/mounthReport');
  };
exports.Attendance = (req, res) => {
    res.render('Attendance and departure/Attendance');
  };
exports.leave = (req, res) => {
    res.render('Attendance and departure/leave');
  };
exports.messages = (req, res) => {
    res.render('messages/message');
  };












  