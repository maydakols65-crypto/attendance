const app = document.querySelector("#app");
const colleges = [
  { name: "College of Arts & Sciences", value: 93 },
  { name: "College of Engineering", value: 91 },
  { name: "College of Education", value: 88 },
  { name: "College of Business", value: 94 },
];
const adminNavItems = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "courses", label: "Courses & Schedules", icon: "calendar" },
  { id: "users", label: "User Accounts", icon: "users" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "reports", label: "Reports", icon: "chart" },
  { id: "settings", label: "Settings", icon: "settings" },
];
const deanNavItems = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "courses", label: "Course Schedules", icon: "calendar" },
  { id: "student-records", label: "Student Records", icon: "users" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "reports", label: "Reports", icon: "chart" },
];
const instructorNavItems = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "class-attendance", label: "Class Attendance", icon: "attendance" },
  { id: "courses", label: "Courses & Schedules", icon: "calendar" },
  { id: "student-records", label: "Student Records", icon: "users" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "absence-documents", label: "Absence Documents", icon: "document" },
  { id: "medical-certificates", label: "Medical Certificates", icon: "medical" },
  { id: "clinic-requests", label: "Clinic Requests", icon: "medical" },
  { id: "interventions", label: "Interventions", icon: "heart" },
  { id: "reports", label: "Reports", icon: "chart" },
  { id: "settings", label: "Settings", icon: "settings" },
];
const clinicNavItems = [
  { id: "student-records", label: "Student Records", icon: "users" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "medical-certificates", label: "Medical Certificates", icon: "medical" },
  { id: "clinic-requests", label: "Clinic Requests", icon: "medical" },
  { id: "reports", label: "Reports", icon: "chart" },
];
const parentNavItems = [
  { id: "parent-dashboard", label: "Children's attendance", icon: "attendance" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "settings", label: "Settings", icon: "settings" },
];
const studentNavItems = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "my-attendance", label: "My Attendance", icon: "attendance" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "medical-certificates", label: "Medical Certificates", icon: "medical" },
  { id: "clinic-requests", label: "Clinic Requests", icon: "medical" },
];
const queryParams = new URLSearchParams(window.location.search);
const demoMode = window.location.hostname === "localhost"
  && queryParams.get("demo") === "1"
  && queryParams.get("offline") === "1";
const liveDemoMode = queryParams.get("demo") === "1" && !demoMode;
const authEmailAliases = Object.freeze({
  admin: "admin@chmsu.edu",
  dean: "dean@chmsu.edu",
  teacher: "teacher@chmsu.edu",
  student: "student@chmsu.edu",
  clinic: "clinic@chmsu.edu",
  parent: "parent@chmsu.edu",
});
const demoAccounts = [
  { id: "demo-admin", email: "admin", username: "admin", idNumber: "", name: "Administrator", role: "Administrator", password: "admin1234", status: "Active" },
  { id: "demo-dean", email: "dean", username: "dean", idNumber: "", name: "Dean", role: "Dean / Program Chair", password: "dean1234", status: "Active" },
  { id: "demo-instructor", email: "teacher", username: "teacher", idNumber: "", name: "Instructor", role: "Instructor", password: "teacher1234", status: "Active" },
  { id: "demo-clinic", email: "clinic", username: "clinic", idNumber: "", name: "Clinic", role: "University Clinic", password: "clinic123", status: "Active" },
  { id: "demo-student", email: "student", username: "student", idNumber: "", name: "Student", role: "Student", password: "1234", status: "Active" },
  { id: "demo-parent", email: "parent", username: "parent", idNumber: "", name: "Parent", role: "Parent / Guardian", password: "parent1234", status: "Active" },
];
const supportedRoles = ["Administrator", "Dean / Program Chair", "Instructor", "University Clinic", "Student", "Parent / Guardian"];
const icons = {
  mark: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="2.4"/><path d="m9.5 16.3 4.2 4.1 8.8-9" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.8 20v-1.6a5.8 5.8 0 0 1 11.6 0V20M16 5a3.5 3.5 0 0 1 0 6.8M17 14.2a5.4 5.4 0 0 1 4.2 5.3"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5V4.5M4 19.5h16"/><path d="m7 15 4-4 3 2 5-6"/><path d="M16 7h3v3"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1.9-1.3 2.3-1.4-.5a7.8 7.8 0 0 1-1.7 1l-.2 1.5h-2.7l-.3-1.5a7.8 7.8 0 0 1-1.7-1l-1.4.5-1.3-2.3 1.1-.9a7.4 7.4 0 0 1 0-2l-1.1-.9 1.3-2.3 1.4.5a7.8 7.8 0 0 1 1.7-1l.3-1.5H16l.3 1.5a7.8 7.8 0 0 1 1.7 1l1.4-.5 1.3 2.3-1.1.9a7.4 7.4 0 0 1-.2 2Z" transform="translate(-1 -1) scale(.96)"/></svg>',
  accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.8 20v-1.6a5.8 5.8 0 0 1 11.6 0V20"/></svg>',
  reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5V4.5M4 19.5h16"/><path d="m7 15 4-4 3 2 5-6"/></svg>',
  attendance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m7.5 12.2 3 3 6-6.5"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  document: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h8l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v6h5M8 13h8M8 17h8"/></svg>',
  medical: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"/><path d="M12 9v6M9 12h6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 8.6c0 5.2-8.8 10.4-8.8 10.4S3.2 13.8 3.2 8.6a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z"/></svg>',
};
const supabaseClient = !demoMode && window.supabase && window.ATTEND_SUPABASE_CONFIG
  ? window.supabase.createClient(window.ATTEND_SUPABASE_CONFIG.url, window.ATTEND_SUPABASE_CONFIG.publishableKey)
  : null;
const backend = {
  available: Boolean(supabaseClient),
  connected: false,
  error: "",
};
let state = {
  page: "login",
  user: null,
  users: [],
  studentRecords: [
    { id: "2025-0814", name: "Kyla Santos", grade: "1st Year", section: "A", faculty: "Prof. Miguel Flores", course: "IS 301 - Human Computer Interaction", attendance: 88, absences: 4, consecutive: 3, standing: "Candidate" },
    { id: "2025-0527", name: "Kyla Santos", grade: "1st Year", section: "A", faculty: "Prof. Leah Tan", course: "IS 305 - Database Systems", attendance: 93, absences: 1, consecutive: 0, standing: "Good" },
    { id: "2025-0621", name: "Marcus Reyes", grade: "2nd Year", section: "B", faculty: "Prof. Miguel Flores", course: "IS 301 - Human Computer Interaction", attendance: 96, absences: 0, consecutive: 0, standing: "Good" },
    { id: "2025-0718", name: "Andrea Cruz", grade: "3rd Year", section: "A", faculty: "Prof. Daniel Reyes", course: "IS 302 - Web Systems", attendance: 82, absences: 3, consecutive: 2, standing: "Monitor" },
    { id: "2025-0942", name: "Joshua Lim", grade: "2nd Year", section: "B", faculty: "Prof. Leah Tan", course: "IS 305 - Database Systems", attendance: 79, absences: 5, consecutive: 1, standing: "Monitor" },
  ],
  courses: [
    { code: "IS 301", title: "Human Computer Interaction", schedule: "MW · 10:00–11:30 AM", room: "Room 204", enrolled: 42, section: "Section A" },
    { code: "IS 305", title: "Database Systems", schedule: "TTH · 1:00–2:30 PM", room: "Computer Lab 2", enrolled: 38, section: "Section A" },
    { code: "IS 309", title: "Systems Analysis & Design", schedule: "F · 8:00–11:00 AM", room: "Room 301", enrolled: 35, section: "Section B" },
  ],
  attendanceRoster: [
    { name: "Andrea Molina", id: "2024-0142", grade: "1st Year", section: "A", status: "Present" },
    { name: "Marco Villanueva", id: "2024-0186", grade: "2nd Year", section: "B", status: "Absent" },
    { name: "Kyla Santos", id: "2024-0221", grade: "1st Year", section: "A", status: "Late" },
    { name: "Daniel Flores", id: "2024-0237", grade: "3rd Year", section: "A", status: "Present" },
    { name: "Rina Garcia", id: "2024-0255", grade: "2nd Year", section: "B", status: "Present" },
  ],
  availableStudents: [],
  availableInstructors: [],
  medicalCertificates: [],
  studentAppeals: [],
  deanAttendanceAlerts: [],
  notifications: [],
  studentRecord: null,
  studentAttendance: [],
  studentAcknowledgements: [],
  clinicRequests: [],
  interventionItems: [],
  interventions: [],
  parentAcknowledgements: [],
  activeCourseIndex: 0,
  children: [],
  profile: { name: "", email: "" },
  preferences: { alerts: true, email: true, sync: true },
  period: "This semester",
  menuOpen: false,
  accountMenuOpen: false,
  search: "",
  studentRecordFilters: { student: "", instructor: "", course: "", year: "", section: "" },
  loginError: "",
  loginIdentifier: "",
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function initials(name) {
  return String(name).trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
}
function roleLandingPage(role) {
  if (role === "Parent / Guardian") return "parent-dashboard";
  if (role === "Student") return "dashboard";
  if (role === "Instructor") return "dashboard";
  if (role === "Dean / Program Chair" || role === "University Clinic") return "student-records";
  return "dashboard";
}
function currentDisplayName() {
  return state.user?.name || (state.user?.role === "Parent / Guardian" ? "Jamie Morgan" : state.profile.name);
}
function requireSupabase(result) {
  if (result.error) throw new Error(result.error.message || "Supabase request failed.");
  return result.data;
}
function resolveAuthEmail(login) {
  const normalizedLogin = String(login).trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(authEmailAliases, normalizedLogin)
    ? authEmailAliases[normalizedLogin]
    : normalizedLogin;
}
function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function parseSchedule(schedule) {
  const timeMatch = schedule.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?\s*[-–]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!timeMatch) return null;
  const dayText = schedule.slice(0, timeMatch.index).toUpperCase();
  const dayTokens = dayText.match(/MONDAY|MON|TUESDAY|TUES|TUE|WEDNESDAY|WED|THURSDAY|THURS|THU|FRIDAY|FRI|SATURDAY|SAT|SUNDAY|SUN|TH|[MTWRFS]/g) || [];
  const dayNumbers = new Set(dayTokens.map((token) => {
    if (token.startsWith("M")) return 1;
    if (token.startsWith("T") && token !== "TH") return 2;
    if (token.startsWith("W")) return 3;
    if (token === "TH" || token.startsWith("R")) return 4;
    if (token.startsWith("F")) return 5;
    if (token.startsWith("SA") || token === "S") return 6;
    if (token.startsWith("SU")) return 0;
    return null;
  }).filter((day) => day !== null));
  if (!dayNumbers.size) return null;
  const toMinutes = (hourText, minuteText, period) => {
    let hour = Number(hourText);
    const minute = Number(minuteText);
    if (hour < 1 || hour > 12 || minute > 59) return null;
    hour = hour % 12 + (period.toUpperCase() === "PM" ? 12 : 0);
    return hour * 60 + minute;
  };
  const end = toMinutes(timeMatch[4], timeMatch[5], timeMatch[6]);
  let start = toMinutes(timeMatch[1], timeMatch[2], timeMatch[3] || timeMatch[6]);
  if (start !== null && end !== null && start >= end && !timeMatch[3]) {
    start = toMinutes(timeMatch[1], timeMatch[2], timeMatch[6] === "PM" ? "AM" : "PM");
  }
  if (start === null || end === null || start >= end) return null;
  return { days: dayNumbers, start, end };
}
function findScheduleConflict(courseDetails) {
  const proposed = parseSchedule(courseDetails.schedule);
  if (!proposed) return "Enter a schedule with days and a valid time range, such as MW · 10:00–11:30 AM.";
  const conflict = state.courses.find((course) => {
    if (course.id && course.id === courseDetails.id) return false;
    if (courseDetails.instructorId && course.instructorId && course.instructorId !== courseDetails.instructorId) return false;
    const existing = parseSchedule(course.schedule);
    return existing
      && [...proposed.days].some((day) => existing.days.has(day))
      && proposed.start < existing.end
      && existing.start < proposed.end;
  });
  return conflict
    ? `This schedule overlaps ${conflict.code} · ${conflict.title}.`
    : "";
}
function formatAttendanceDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(year, month - 1, day));
}
async function loadCurrentUser(authUser) {
  const profile = requireSupabase(await supabaseClient
    .from("profiles")
    .select("id, email, full_name, username, id_number, role, status")
    .eq("id", authUser.id)
    .single());
  if (profile.status !== "Active") {
    await supabaseClient.auth.signOut();
    throw new Error("This account is suspended. Contact a system administrator.");
  }
  state.user = {
    id: profile.id,
    email: profile.email,
    name: profile.full_name || profile.username,
    role: profile.role,
    status: profile.status,
    idNumber: profile.id_number || "",
  };
  state.profile = { name: profile.full_name || profile.username, email: profile.email, idNumber: profile.id_number || "" };
  state.page = roleLandingPage(profile.role);
}
async function loadRoleData() {
  if (!demoMode) state.clinicRequests = [];
  if (state.user.role !== "Student") {
    state.studentRecord = null;
    state.studentAttendance = [];
  }
  if (demoMode) {
    state.users = state.user.role === "Administrator" ? demoAccounts.map((account) => ({ ...account })) : [];
    state.availableInstructors = ["Administrator", "Dean / Program Chair"].includes(state.user.role)
      ? demoAccounts.filter((account) => account.role === "Instructor")
      : [];
    state.courses.forEach((course) => {
      course.roster = state.attendanceRoster;
      if (course.recordedToday === undefined) course.recordedToday = false;
    });
    if (!state.medicalCertificates.length) state.medicalCertificates = [
      { id: "demo-certificate-1", courseAttendanceId: "demo-attendance-2", studentId: "2024-0186", studentName: "Marco Villanueva", studentNumber: "2024-0186", courseId: "demo-course-1", courseCode: "IS 301", courseTitle: "Human Computer Interaction", instructorName: "Instructor", originalFilename: "marco-medical-certificate.pdf", note: "Medical visit documentation", status: "Pending", clinicQuery: "", createdAt: new Date().toISOString() },
      { id: "demo-certificate-2", courseAttendanceId: "demo-attendance-3", studentId: "2024-0221", studentName: "Kyla Santos", studentNumber: "2024-0221", courseId: "demo-course-2", courseCode: "IS 305", courseTitle: "Database Systems", instructorName: "Instructor", originalFilename: "kyla-medical-certificate.pdf", note: "Certificate attached", status: "Validated", clinicQuery: "", createdAt: new Date().toISOString() },
    ];
    state.deanAttendanceAlerts = [
      { course_attendance_id: "demo-alert-1", student_id: "demo-student-a", student_name: "Andrea Cruz", student_number: "2025-0718", course_id: "demo-course-1", course_code: "IS 301", course_title: "Human Computer Interaction", instructor_id: "demo-instructor", instructor_name: "Instructor", attendance_date: localDateString(), absence_streak: 1, acknowledgement_id: null, dropout_slip_sent_at: null },
      { course_attendance_id: "demo-alert-2", student_id: "demo-student-b", student_name: "Joshua Lim", student_number: "2025-0942", course_id: "demo-course-2", course_code: "IS 305", course_title: "Database Systems", instructor_id: "demo-instructor", instructor_name: "Instructor", attendance_date: localDateString(), absence_streak: 2, acknowledgement_id: null, dropout_slip_sent_at: null },
      { course_attendance_id: "demo-alert-3", student_id: "demo-student-c", student_name: "Marcus Reyes", student_number: "2025-0621", course_id: "demo-course-3", course_code: "IS 309", course_title: "Systems Analysis & Design", instructor_id: "demo-instructor", instructor_name: "Instructor", attendance_date: localDateString(), absence_streak: 3, acknowledgement_id: null, dropout_slip_sent_at: null },
    ];
    state.studentAppeals = [
      { id: "demo-medical-appeal-1", studentId: "demo-student-record", studentName: "Jordan Morgan", studentNumber: "2025-0814", courseId: "demo-course-1", courseCode: "IS 301", courseTitle: "Human Computer Interaction", instructorId: "demo-instructor", instructorName: "Instructor", clinicName: "Community Health Center", originalFilename: "jordan-medical-certificate.pdf", note: "Medical certificate for absence", status: state.user.role === "Instructor" ? "Pending Instructor Acknowledgment" : "Pending Dean Review", storagePath: "", createdAt: new Date().toISOString() },
    ];
    state.notifications = [
      { id: "demo-notification-1", category: "clinic_request", title: "New clinic request", message: "Jordan Morgan submitted a wellness checkup request.", created_at: new Date().toISOString(), read_at: null },
      { id: "demo-notification-2", category: "medical_appeal", title: "Medical certificate appeal needs review", message: "Jordan Morgan submitted a certificate from Community Health Center for IS 301.", created_at: new Date(Date.now() - 3600000).toISOString(), read_at: null },
      { id: "demo-notification-3", category: "absence_acknowledged", title: "Absence alert reviewed", message: "The Dean reviewed Jordan Morgan's two consecutive absences in IS 301.", created_at: new Date(Date.now() - 7200000).toISOString(), read_at: null },
      { id: "demo-notification-4", category: "medical_appeal_approved", title: "Dean acknowledged a medical appeal", message: "The Dean acknowledged Jordan Morgan's medical certificate from Community Health Center for IS 301. Please review and acknowledge it.", created_at: new Date(Date.now() - 1800000).toISOString(), read_at: null },
    ].filter((notification) => (
      state.user.role === "University Clinic" ? notification.category === "clinic_request"
        : state.user.role === "Dean / Program Chair" ? notification.category === "medical_appeal"
        : state.user.role === "Instructor" ? notification.category === "medical_appeal_approved"
          : state.user.role === "Parent / Guardian" ? notification.category === "absence_acknowledged"
            : false
    ));
    if (state.user.role === "University Clinic") state.clinicRequests = [
      { id: "demo-clinic-1", request_code: "MR-2026-094", student_id: "demo-student-a", subject: "Medical checkup for fever-related absence", message: "Medical checkup for fever-related absence", status: "Resolved", response: "clinic-certificate-andrea-molina-oct15.pdf", created_at: "2026-10-15T09:40:00+08:00", updated_at: "2026-10-15T11:30:00+08:00", students: { name: "Andrea Molina", student_number: "2024-0142", program: "BS Information Systems", grade: "3rd Year", section: "A" } },
      { id: "demo-clinic-2", request_code: "MR-2026-104", student_id: "demo-student-a", subject: "Fever and respiratory symptoms", message: "Fever and respiratory symptoms", status: "New", response: "", created_at: "2026-10-16T09:42:00+08:00", updated_at: "2026-10-16T09:42:00+08:00", students: { name: "Andrea Molina", student_number: "2024-0142", program: "BS Information Systems", grade: "3rd Year", section: "A" } },
      { id: "demo-clinic-3", request_code: "MR-2026-103", student_id: "demo-student-b", subject: "Physical checkup after class absence", message: "Physical checkup after class absence", status: "In review", response: "Checkup scheduled for Oct 21, 2026.", created_at: "2026-10-20T14:15:00+08:00", updated_at: "2026-10-20T14:15:00+08:00", students: { name: "Marco Villanueva", student_number: "2024-0186", program: "BS Information Systems", grade: "2nd Year", section: "B" } },
      { id: "demo-clinic-4", request_code: "MR-2026-099", student_id: "demo-student-c", subject: "Migraine and dizziness", message: "Migraine and dizziness", status: "Resolved", response: "medical-certificate-kyla-santos-oct18.pdf", created_at: "2026-10-18T09:00:00+08:00", updated_at: "2026-10-18T15:40:00+08:00", students: { name: "Kyla Santos", student_number: "2024-0221", program: "BS Information Systems", grade: "1st Year", section: "A" } },
    ];
    if (!state.interventionItems.length) state.interventionItems = [
      { id: "demo-parent-record-4", studentId: "2025-0814", studentName: "Jordan Morgan", courseId: "demo-course-1", courseCode: "IS 301", courseTitle: "Human Computer Interaction", date: localDateString(), status: "Absent", parentAcknowledged: state.parentAcknowledgements.includes("demo-parent-record-4") },
      { id: "demo-parent-record-3", studentId: "2025-0814", studentName: "Jordan Morgan", courseId: "demo-course-2", courseCode: "IS 305", courseTitle: "Database Systems", date: localDateString(), status: "Late", parentAcknowledged: state.parentAcknowledgements.includes("demo-parent-record-3") },
    ];
    state.children = state.user.role === "Parent / Guardian"
      ? [{
        id: "demo-parent-student",
        name: "Jordan Morgan",
        year: "Grade 10 · Section A",
        studentId: "2025-0814",
        status: "Present",
        checkIn: "7:42 AM",
        rate: "96%",
        recent: [
          { id: "demo-parent-record-1", source: "attendance_record_id", acknowledged: false, date: "Today", day: "Mon", status: "Present", detail: "Checked in at 7:42 AM" },
          { id: "demo-parent-record-2", source: "attendance_record_id", acknowledged: false, date: "Nov 21", day: "Fri", status: "Present", detail: "Checked in at 7:39 AM" },
          { id: "demo-parent-record-3", source: "course_attendance_id", acknowledged: state.parentAcknowledgements.includes("demo-parent-record-3"), date: "Nov 20", day: "Thu", status: "Late", detail: "Checked in at 8:16 AM" },
          { id: "demo-parent-record-4", source: "attendance_record_id", acknowledged: state.parentAcknowledgements.includes("demo-parent-record-4"), date: "Nov 19", day: "Wed", status: "Absent", detail: "No check-in recorded" },
        ],
      }]
      : [];
    if (state.user.role === "Student") {
      const student = {
        id: "demo-student-record",
        name: "Jordan Morgan",
        student_number: "2025-0814",
        grade: "Grade 8",
        section: "Mahogany",
      };
      state.studentRecord = student;
      const studentCertificates = state.medicalCertificates.filter((certificate) => certificate.studentId === student.id);
      state.medicalCertificates = studentCertificates.length ? studentCertificates : [{
        id: "demo-student-certificate-1",
        studentId: student.id,
        studentName: student.name,
        studentNumber: student.student_number,
        originalFilename: "absence-note.pdf",
        note: "Document submitted for review",
        status: "Pending",
        clinic_query: "",
        createdAt: new Date().toISOString(),
      }];
      state.studentAttendance = [
        { id: "demo-student-attendance-1", source: "attendance_record_id", date: localDateString(), status: "Present", checkIn: "07:42", course: "General attendance", acknowledged: false },
        { id: "demo-student-attendance-2", source: "attendance_record_id", date: localDateString(new Date(Date.now() - 86400000)), status: "Late", checkIn: "08:16", course: "General attendance", acknowledged: false },
        { id: "demo-student-attendance-3", source: "attendance_record_id", date: localDateString(new Date(Date.now() - 2 * 86400000)), status: "Absent", checkIn: "", course: "General attendance", acknowledged: false },
        { id: "demo-course-attendance-1", source: "course_attendance_id", course_id: "demo-course-1", instructor_id: "demo-instructor", date: localDateString(new Date(Date.now() - 3 * 86400000)), status: "Absent", checkIn: "", course: "IS 301 · Human Computer Interaction", acknowledged: false },
      ];
    }
    return;
  }
  if (!backend.available || !state.user) return;
  if (state.user.role === "Administrator") {
    const users = requireSupabase(await supabaseClient
      .from("profiles")
      .select("id, full_name, email, username, id_number, role, status")
      .order("full_name"));
    state.users = users.map((user) => ({
      id: user.id,
      name: user.full_name || user.username || user.email,
      email: user.email,
      username: user.username,
      idNumber: user.id_number || "",
      role: user.role,
      status: user.status,
    }));
    await loadInstructorData();
  } else if (state.user.role === "Parent / Guardian") {
    const links = requireSupabase(await supabaseClient
      .from("parent_students")
      .select("student_id, students(id, name, student_number, grade, section)")
      .eq("parent_user_id", state.user.id));
    const students = links.map((link) => link.students).filter(Boolean);
    if (!students.length) {
      state.children = [];
    } else {
      const today = localDateString();
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - 29);
      const records = requireSupabase(await supabaseClient
        .from("attendance_records")
        .select("id, student_id, attendance_date, status, check_in")
        .in("student_id", students.map((student) => student.id))
        .gte("attendance_date", localDateString(cutoffDate))
        .lte("attendance_date", today)
        .order("attendance_date", { ascending: false }));
      const courseRecords = requireSupabase(await supabaseClient
        .from("course_attendance")
        .select("id, course_id, student_id, attendance_date, status, check_in, courses(course_code, title)")
        .in("student_id", students.map((student) => student.id))
        .gte("attendance_date", localDateString(cutoffDate))
        .lte("attendance_date", today)
        .order("attendance_date", { ascending: false }));
      const acknowledgements = requireSupabase(await supabaseClient
        .from("parent_acknowledgements")
        .select("attendance_record_id, course_attendance_id")
        .eq("parent_user_id", state.user.id));
      const acknowledgedIds = new Set(acknowledgements.map((item) => item.attendance_record_id || item.course_attendance_id));
      const allRecords = [
        ...records.map((record) => ({ ...record, source: "attendance_record_id", course: null })),
        ...courseRecords.map((record) => ({ ...record, source: "course_attendance_id", course: record.courses })),
      ]
        .sort((a, b) => b.attendance_date.localeCompare(a.attendance_date));
      state.children = students.map((student) => {
        const attendance = allRecords.filter((record) => record.student_id === student.id);
        const todayRecord = attendance.find((record) => record.attendance_date === today);
        const attended = attendance.filter((record) => ["Present", "Late"].includes(record.status)).length;
        const recent = attendance.slice(0, 5).map((record) => ({
          id: record.id,
          source: record.source,
          acknowledged: acknowledgedIds.has(record.id),
          date: record.attendance_date === today ? "Today" : formatAttendanceDate(record.attendance_date),
          day: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(
            new Date(`${record.attendance_date}T12:00:00`)
          ),
          status: record.status,
          detail: record.course
            ? `${record.course.course_code} · ${record.course.title}`
            : record.check_in
              ? `Checked in at ${new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" })
                .format(new Date(`2000-01-01T${record.check_in}`))}`
              : "No check-in time recorded",
        }));
        return {
          id: student.id,
          name: student.name,
          year: `${student.grade} · Section ${student.section}`,
          studentId: student.student_number,
          status: todayRecord?.status || "Not recorded",
          checkIn: todayRecord?.check_in
            ? new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" })
              .format(new Date(`2000-01-01T${todayRecord.check_in}`))
            : "—",
          rate: attendance.length ? `${Math.round(attended / attendance.length * 100)}%` : "—",
          recent,
        };
      });
    }
  } else if (state.user.role === "Student") {
    await loadStudentData();
  } else if (state.user.role === "Dean / Program Chair") {
    await loadInstructorData();
  } else if (state.user.role === "Instructor") {
    await loadInstructorData();
  } else if (state.user.role === "University Clinic") {
    await loadInstructorData();
    await loadClinicData();
  }
  await loadWorkflowData();
  const preference = requireSupabase(await supabaseClient
    .from("user_preferences")
    .select("alerts_enabled, email_reports_enabled, offline_sync_enabled")
    .eq("user_id", state.user.id)
    .maybeSingle());
  if (preference) {
    state.preferences = {
      alerts: preference.alerts_enabled,
      email: preference.email_reports_enabled,
      sync: preference.offline_sync_enabled,
    };
  }
}
async function loadStudentData() {
  state.studentRecord = null;
  state.studentAttendance = [];
  state.medicalCertificates = [];
  state.clinicRequests = [];
  if (!state.profile.idNumber) return;
  const student = requireSupabase(await supabaseClient
    .from("students")
    .select("id, name, student_number, grade, section, program")
    .eq("student_number", state.profile.idNumber)
    .maybeSingle());
  if (!student) return;
  state.studentRecord = student;
  const [dailyRows, classRows, certificates, acknowledgements, requests] = await Promise.all([
    supabaseClient.from("attendance_records")
      .select("id, attendance_date, status, check_in")
      .eq("student_id", student.id)
      .order("attendance_date", { ascending: false }),
    supabaseClient.from("course_attendance")
      .select("id, attendance_date, status, check_in, course_id, courses(instructor_id, course_code, title)")
      .eq("student_id", student.id)
      .order("attendance_date", { ascending: false }),
    supabaseClient.from("medical_certificates")
      .select("id, attendance_record_id, course_attendance_id, storage_path, original_filename, note, status, clinic_query, clinic_name, dean_acknowledged_at, instructor_acknowledged_at, created_at")
      .eq("student_id", student.id)
      .order("created_at", { ascending: false }),
    supabaseClient.from("student_alert_acknowledgements")
      .select("attendance_record_id, course_attendance_id")
      .eq("student_id", student.id),
    supabaseClient.from("clinic_requests")
      .select("id, subject, message, status, response, created_at, updated_at, clinic_deliverables(id, storage_path, original_filename, note, created_at)")
      .eq("student_id", student.id)
      .order("created_at", { ascending: false }),
  ]);
  const attendanceRecords = requireSupabase(dailyRows);
  const courseRecords = requireSupabase(classRows);
  const certificateRows = requireSupabase(certificates);
  const acknowledged = requireSupabase(acknowledgements);
  state.clinicRequests = requireSupabase(requests);
  state.medicalCertificates = certificateRows.map((certificate) => ({
    ...certificate,
    storagePath: certificate.storage_path,
    originalFilename: certificate.original_filename,
    clinicQuery: certificate.clinic_query,
    clinicName: certificate.clinic_name,
    createdAt: certificate.created_at,
    studentId: student.id,
    studentName: student.name,
    studentNumber: student.student_number,
    courseCode: "",
  }));
  const acknowledgedIds = new Set(acknowledged.map((item) => item.attendance_record_id || item.course_attendance_id));
  state.studentAttendance = [
    ...attendanceRecords.map((record) => ({ ...record, source: "attendance_record_id", course: "General attendance" })),
    ...courseRecords.map((record) => ({
      ...record,
      source: "course_attendance_id",
      instructor_id: record.courses?.instructor_id || null,
      course: record.courses ? `${record.courses.course_code} · ${record.courses.title}` : "Class attendance",
    })),
  ].map((record) => ({
    id: record.id,
    source: record.source,
    date: record.attendance_date,
    status: record.status,
    checkIn: record.check_in || "",
    course: record.course,
    course_id: record.course_id || null,
    instructor_id: record.instructor_id || null,
    acknowledged: acknowledgedIds.has(record.id),
  })).sort((a, b) => b.date.localeCompare(a.date));
}
async function loadInstructorData() {
  const canManageCourses = ["Administrator", "Dean / Program Chair"].includes(state.user.role);
  let coursesQuery = supabaseClient.from("courses")
    .select("id, instructor_id, course_code, title, schedule, room, section, course_enrollments(student_id, students(id, name, student_number, grade, section))");
  if (!["Administrator", "Dean / Program Chair", "University Clinic"].includes(state.user.role)) {
    coursesQuery = coursesQuery.eq("instructor_id", state.user.id);
  }
  const [courseRows, students, instructors] = await Promise.all([
    coursesQuery.order("course_code"),
    canManageCourses
      ? supabaseClient.from("students").select("id, name, student_number").order("name")
      : Promise.resolve({ data: [], error: null }),
    canManageCourses
      ? supabaseClient.from("profiles").select("id, full_name, username").eq("role", "Instructor").eq("status", "Active").order("full_name")
      : Promise.resolve({ data: [], error: null }),
  ]);
  const courses = requireSupabase(courseRows);
  state.availableStudents = requireSupabase(students);
  state.availableInstructors = requireSupabase(instructors).map((instructor) => ({
    id: instructor.id,
    name: instructor.full_name || instructor.username,
  }));
  if (!courses.length) {
    state.courses = [];
    state.studentRecords = [];
    state.attendanceRoster = [];
    state.medicalCertificates = [];
    state.interventionItems = [];
    state.interventions = [];
    state.activeCourseIndex = 0;
    return;
  }
  const courseIds = courses.map((course) => course.id);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);
  const attendance = requireSupabase(await supabaseClient
    .from("course_attendance")
    .select("id, course_id, student_id, attendance_date, status, check_in")
    .in("course_id", courseIds)
    .gte("attendance_date", localDateString(cutoff))
    .order("attendance_date", { ascending: false }));
  const today = localDateString();
  state.courses = courses.map((course) => {
    const enrollments = (course.course_enrollments || []).filter((enrollment) => enrollment.students);
    const roster = enrollments.map((enrollment) => {
      const student = enrollment.students;
      const records = attendance
        .filter((record) => record.course_id === course.id && record.student_id === student.id)
        .sort((a, b) => b.attendance_date.localeCompare(a.attendance_date));
      const todayRecord = records.find((record) => record.attendance_date === today);
      return {
        id: student.id,
        name: student.name,
        studentNumber: student.student_number,
        grade: student.grade,
        section: student.section,
        status: todayRecord?.status || "Not recorded",
        checkIn: todayRecord?.check_in || null,
        records,
      };
    });
    return {
      id: course.id,
      instructorId: course.instructor_id,
      instructorName: state.availableInstructors.find((instructor) => instructor.id === course.instructor_id)?.name || "",
      code: course.course_code,
      title: course.title,
      schedule: course.schedule,
      room: course.room,
      section: course.section,
      enrolled: roster.length,
      roster,
      recordedToday: attendance.some((record) => record.course_id === course.id && record.attendance_date === today),
    };
  });
  state.activeCourseIndex = Math.min(state.activeCourseIndex, state.courses.length - 1);
  state.attendanceRoster = state.courses[state.activeCourseIndex].roster;
  const recordMap = new Map();
  state.courses.forEach((course) => course.roster.forEach((student) => {
    const records = student.records;
    let consecutive = 0;
    for (const record of records) {
      if (record.status !== "Absent") break;
      consecutive += 1;
    }
    const absentCount = records.filter((record) => record.status === "Absent").length;
    const rate = records.length
      ? Math.round(records.filter((record) => ["Present", "Late"].includes(record.status)).length / records.length * 100)
      : 0;
    const standing = consecutive >= 3 ? "Candidate" : consecutive >= 2 || rate < 90 ? "Monitor" : "Good";
    recordMap.set(`${student.id}:${course.id}`, {
      id: student.studentNumber,
      studentId: student.id,
      studentNumber: student.studentNumber,
      name: student.name,
      grade: student.grade,
      section: student.section,
      faculty: course.instructorName || "Instructor not assigned",
      instructorId: course.instructorId,
      courseId: course.id,
      course: `${course.code} - ${course.title}`,
      attendance: rate,
      absences: absentCount,
      consecutive,
      standing,
    });
  }));
  state.studentRecords = [...recordMap.values()];
  const certificates = requireSupabase(await supabaseClient
    .from("medical_certificates")
    .select("id, course_attendance_id, student_id, course_id, instructor_id, submitted_by, storage_path, original_filename, note, status, clinic_query, clinic_name, dean_acknowledged_at, instructor_acknowledged_at, created_at, students(name, student_number), courses(course_code, title)")
    .eq("instructor_id", state.user.id)
    .eq("submitted_by", state.user.id)
    .order("created_at", { ascending: false }));
  state.medicalCertificates = certificates.map((certificate) => ({
    id: certificate.id,
    courseAttendanceId: certificate.course_attendance_id,
    studentId: certificate.student_id,
    courseId: certificate.course_id,
    instructorId: certificate.instructor_id,
    storagePath: certificate.storage_path,
    originalFilename: certificate.original_filename,
    note: certificate.note,
    status: certificate.status,
    clinicQuery: certificate.clinic_query,
    clinicName: certificate.clinic_name,
    submittedBy: certificate.submitted_by,
    deanAcknowledgedAt: certificate.dean_acknowledged_at,
    instructorAcknowledgedAt: certificate.instructor_acknowledged_at,
    createdAt: certificate.created_at,
    studentName: certificate.students?.name || "Student",
    studentNumber: certificate.students?.student_number || "",
    courseCode: certificate.courses?.course_code || "",
    courseTitle: certificate.courses?.title || "",
    instructorName: currentDisplayName(),
  }));
  const absenceEvents = attendance.filter((record) => ["Absent", "Late"].includes(record.status));
  const absenceIds = absenceEvents.map((record) => record.id);
  const [acknowledgements, interventions] = absenceIds.length
    ? await Promise.all([
      supabaseClient.from("parent_acknowledgements")
        .select("course_attendance_id, acknowledged_at")
        .in("course_attendance_id", absenceIds),
      supabaseClient.from("interventions")
        .select("id, course_attendance_id, note, created_at")
        .eq("instructor_id", state.user.id)
        .in("course_attendance_id", absenceIds)
        .order("created_at", { ascending: false }),
    ])
    : [{ data: [], error: null }, { data: [], error: null }];
  const acknowledgementRows = requireSupabase(acknowledgements);
  const interventionRows = requireSupabase(interventions);
  const acknowledgedAttendance = new Set(acknowledgementRows.map((row) => row.course_attendance_id));
  state.interventions = interventionRows;
  state.interventionItems = absenceEvents.map((record) => {
    const course = state.courses.find((item) => item.id === record.course_id);
    const student = course?.roster.find((item) => item.id === record.student_id);
    return {
      id: record.id,
      studentId: record.student_id,
      studentName: student?.name || "Student",
      studentNumber: student?.studentNumber || "",
      courseId: record.course_id,
      courseCode: course?.code || "",
      courseTitle: course?.title || "",
      date: record.attendance_date,
      status: record.status,
      parentAcknowledged: acknowledgedAttendance.has(record.id),
      intervention: interventionRows.find((item) => item.course_attendance_id === record.id) || null,
    };
  });
}
async function loadClinicData() {
  const certificates = requireSupabase(await supabaseClient
    .from("medical_certificates")
    .select("id, course_attendance_id, student_id, course_id, instructor_id, storage_path, original_filename, note, status, clinic_query, clinic_name, created_at, students(name, student_number), courses(course_code, title), course_attendance(attendance_date, status)")
    .order("created_at", { ascending: false }));
  state.medicalCertificates = certificates.map((certificate) => ({
    id: certificate.id,
    courseAttendanceId: certificate.course_attendance_id,
    studentId: certificate.student_id,
    courseId: certificate.course_id,
    instructorId: certificate.instructor_id,
    storagePath: certificate.storage_path,
    originalFilename: certificate.original_filename,
    note: certificate.note,
    status: certificate.status,
    clinicQuery: certificate.clinic_query,
    clinicName: certificate.clinic_name,
    createdAt: certificate.created_at,
    studentName: certificate.students?.name || "Student",
    studentNumber: certificate.students?.student_number || "",
    courseCode: certificate.courses?.course_code || "",
    courseTitle: certificate.courses?.title || "",
    attendanceDate: certificate.course_attendance?.attendance_date || "",
    attendanceStatus: certificate.course_attendance?.status || "",
    instructorName: state.users.find((user) => user.id === certificate.instructor_id)?.name || "Instructor",
  }));
  state.clinicRequests = requireSupabase(await supabaseClient
    .from("clinic_requests")
    .select("id, request_code, student_id, subject, message, status, response, created_at, updated_at, students(name, student_number, grade, section, program), clinic_deliverables(id, storage_path, original_filename, note, created_at)")
    .order("created_at", { ascending: false }));
}
async function loadWorkflowData() {
  state.studentAppeals = [];
  state.deanAttendanceAlerts = [];
  if (state.user.role === "Dean / Program Chair") {
    const [alerts, appeals] = await Promise.all([
      supabaseClient.from("dean_attendance_alerts")
        .select("course_attendance_id, student_id, student_name, student_number, course_id, course_code, course_title, instructor_id, instructor_name, attendance_date, absence_streak, acknowledgement_id, acknowledged_at, dropout_slip_sent_at")
        .order("attendance_date", { ascending: false }),
      supabaseClient.from("medical_certificates")
        .select("id, student_id, course_id, course_attendance_id, attendance_record_id, instructor_id, submitted_by, storage_path, original_filename, note, clinic_name, status, created_at, students(name, student_number), courses(course_code, title)")
        .eq("status", "Pending Dean Review")
        .order("created_at", { ascending: false }),
    ]);
    state.deanAttendanceAlerts = requireSupabase(alerts);
    state.studentAppeals = requireSupabase(appeals).map(mapMedicalAppeal);
  } else if (state.user.role === "Instructor") {
    const appeals = requireSupabase(await supabaseClient
      .from("medical_certificates")
      .select("id, student_id, course_id, course_attendance_id, attendance_record_id, instructor_id, submitted_by, storage_path, original_filename, note, clinic_name, status, created_at, students(name, student_number), courses(course_code, title)")
      .eq("instructor_id", state.user.id)
      .eq("status", "Pending Instructor Acknowledgment")
      .order("created_at", { ascending: false }));
    state.studentAppeals = appeals.map(mapMedicalAppeal);
  }
  state.notifications = requireSupabase(await supabaseClient
    .from("notifications")
    .select("id, category, title, message, student_id, course_id, medical_certificate_id, clinic_request_id, created_at, read_at")
    .eq("recipient_user_id", state.user.id)
    .order("created_at", { ascending: false })
    .limit(100));
}
function mapMedicalAppeal(certificate) {
  return {
    id: certificate.id,
    studentId: certificate.student_id,
    studentName: certificate.students?.name || "Student",
    studentNumber: certificate.students?.student_number || "",
    courseId: certificate.course_id,
    courseCode: certificate.courses?.course_code || "",
    courseTitle: certificate.courses?.title || "",
    instructorId: certificate.instructor_id,
    storagePath: certificate.storage_path,
    originalFilename: certificate.original_filename,
    note: certificate.note,
    clinicName: certificate.clinic_name,
    status: certificate.status,
    createdAt: certificate.created_at,
    courseAttendanceId: certificate.course_attendance_id,
    attendanceRecordId: certificate.attendance_record_id,
  };
}
function brand(extra = "") {
  return `<div class="brand ${extra}"><span class="brand-mark">${icons.mark}</span><strong class="brand-name">Web-Based Student Attendance Monitoring and Data Tracking System</strong></div>`;
}
function button(text, action, extra = "", icon = "") {
  return `<button type="button" class="btn ${extra}" data-action="${action}">${icon}${text}</button>`;
}
function loginView() {
  const demoAccountsMarkup = demoMode
    ? `<div class="security-note"><span aria-hidden="true">ⓘ</span><span><strong>Local preview only.</strong> These accounts stay in this browser and do not use Supabase.<br>${demoAccounts.map((account) => `<code>${escapeHtml(account.email)}</code> — ${escapeHtml(account.role)} — <code>${escapeHtml(account.password)}</code>`).join("<br>")}</span></div>`
    : "";
  return `<main class="login-shell">
    <section class="login-card">
      ${brand()}
      <p class="eyebrow">Welcome back</p>
      <h1>Sign in to your workspace</h1>
      <p class="login-copy">${demoMode ? "Sign in using a role account for this local preview." : liveDemoMode ? "Sign in with your Supabase account. Changes are saved to the Attend database." : "Sign in with the account created for you by your school administrator."}</p>
      <form id="login-form">
        <div class="field"><label for="login-email">Username</label><input id="login-email" name="email" type="text" value="${escapeHtml(state.loginIdentifier)}" placeholder="Enter admin, dean, teacher, clinic, student, or parent" required autocomplete="username"></div>
        <div class="field"><label for="login-password">Password</label><div class="password-wrap"><input id="login-password" name="password" type="password" placeholder="Enter your password" required autocomplete="current-password"><button type="button" class="password-toggle" data-action="toggle-password">Show</button></div></div>
        <div class="login-options"><label class="checkline"><input type="checkbox" checked> Remember this device</label></div>
        <button class="btn btn-primary btn-full" type="submit" ${!backend.available && !demoMode ? "disabled" : ""}>Sign in</button>
      </form>
      ${backend.error ? `<div class="backend-error" role="alert">${escapeHtml(backend.error)}</div>` : ""}
      ${state.loginError ? `<div class="backend-error" role="alert">${escapeHtml(state.loginError)}</div>` : ""}
      ${demoAccountsMarkup}
      ${demoMode ? "" : '<div class="security-note"><span aria-hidden="true">◆</span><span><strong>Protected university system.</strong> Roles and access are verified by Supabase. Never share your password.</span></div>'}
      <p class="demo-note">${demoMode ? "Local-only preview. No Supabase account or data is used." : liveDemoMode ? "Use the password configured for your Supabase account. Role access is assigned in Supabase, not on this screen." : "New accounts and role assignments are managed in Supabase."}</p>
    </section>
  </main>`;
}
function sidebar() {
  let navItems = adminNavItems;
  if (state.user?.role === "Parent / Guardian") navItems = parentNavItems;
  if (state.user?.role === "Student") navItems = studentNavItems;
  if (state.user?.role === "Dean / Program Chair") navItems = deanNavItems;
  if (state.user?.role === "Instructor") navItems = instructorNavItems;
  if (state.user?.role === "University Clinic") navItems = clinicNavItems;
  const displayName = currentDisplayName();
  return `<div class="mobile-backdrop ${state.menuOpen ? "show" : ""}" data-action="close-menu"></div>
  <aside class="sidebar ${state.menuOpen ? "open" : ""}">
    ${brand()}
    <div class="nav-label">Workspace</div>
    <nav class="nav-list" aria-label="Main navigation">${navItems.map((item) => `<button type="button" class="nav-link ${state.page === item.id ? "active" : ""}" data-page="${item.id}"><span class="nav-icon">${icons[item.icon]}</span>${item.label}</button>`).join("")}</nav>
    <div class="sidebar-bottom">
      <div class="online-card"><div class="online-title"><span class="online-dot"></span>${demoMode ? "Local preview" : "System online"}</div><p class="online-caption">${demoMode ? "No database connected" : backend.connected ? "Supabase connected" : "Supabase unavailable"}</p></div>
      <div class="account-menu-wrap">
        <button class="account-button" type="button" data-action="toggle-account-menu" aria-expanded="${state.accountMenuOpen}"><span class="avatar">${initials(displayName)}</span><span class="account-meta"><strong>${escapeHtml(displayName)}</strong><span>${escapeHtml(state.user?.role || "Administrator")}</span></span><span aria-hidden="true">⌄</span></button>
        ${state.accountMenuOpen ? `<div class="account-menu"><button type="button" data-page="settings">Settings</button><button type="button" data-action="signout">Log out</button></div>` : ""}
      </div>
    </div>
  </aside>`;
}
function topbar() {
  const displayName = currentDisplayName();
  return `<header class="topbar"><button class="mobile-menu" type="button" data-action="toggle-menu" aria-label="Open menu">☰</button>${brand()}<span class="avatar">${initials(displayName)}</span></header>`;
}
function pageHeading(title, subtitle, actionMarkup = "") {
  return `<div class="page-heading"><div><p class="eyebrow">Attend workspace</p><h1>${title}</h1><p>${subtitle}</p></div>${actionMarkup ? `<div class="heading-actions">${actionMarkup}</div>` : ""}</div>`;
}
function trendChart(analytics = false) {
  const points = analytics ? "55,137 135,115 215,122 295,93 375,100 455,79 535,85 615,57" : "55,118 160,142 265,109 370,128 475,86 580,116 685,96";
  const months = analytics ? ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] : ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const line = analytics ? "#3974cc" : "#098c80";
  const dots = points.split(" ").map((point) => {
    const [x, y] = point.split(",");
    return `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="${line}" stroke-width="3"/>`;
  }).join("");
  const labels = months.map((month, i) => `<text x="${analytics ? 70 + i * 105 : 98 + i * 142}" y="202" fill="#8a95a5" font-size="10" text-anchor="middle">${month}</text>`).join("");
  return `<div class="${analytics ? "analytics-chart" : "chart-wrap"}"><svg viewBox="0 0 740 220" role="img" aria-label="${analytics ? "Campus attendance by month" : "Weekly attendance trend"}">
    <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${line}" stop-opacity=".16"/><stop offset="1" stop-color="${line}" stop-opacity="0"/></linearGradient></defs>
    <path d="M45 45H710M45 92H710M45 139H710M45 175H710" stroke="#edf0f4" stroke-width="1"/>
    ${analytics ? '<text x="7" y="48" fill="#8994a5" font-size="10">96%</text><text x="7" y="95" fill="#8994a5" font-size="10">90%</text><text x="7" y="142" fill="#8994a5" font-size="10">84%</text>' : ""}
    <polygon points="${analytics ? `55,175 ${points} 615,175` : `55,175 ${points} 685,175`}" fill="url(#chart-fill)"/>
    <polyline points="${points}" fill="none" stroke="${line}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}${labels}
  </svg></div>`;
}
function collegeBars() {
  return `<div class="college-list">${colleges.map((college) => `<div class="college-row"><div class="college-label"><span>${college.name}</span><strong>${college.value}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${college.value}%"></div></div></div>`).join("")}</div>`;
}
function activeAttendanceRoster() {
  return state.courses[state.activeCourseIndex]?.roster || state.attendanceRoster;
}
function dashboardView() {
  return `<main class="dashboard-page"><div class="page-content">
    ${pageHeading("System overview", "Campus metrics are not connected to attendance records", button("Export report", "export-dashboard", "btn-primary", "↓ "))}
    <section class="kpi-grid" aria-label="System statistics">
      <article class="kpi-card"><span class="kpi-icon">${icons.accounts}</span><div class="kpi-copy"><p>Active accounts</p><strong>1,462</strong><span>Across all roles</span></div></article>
      <article class="kpi-card"><span class="kpi-icon blue">${icons.reports}</span><div class="kpi-copy"><p>Reports generated</p><strong>28</strong><span class="blue">This month</span></div></article>
      <article class="kpi-card"><span class="kpi-icon">${icons.attendance}</span><div class="kpi-copy"><p>Attendance today</p><strong>91.8%</strong><span>Campus-wide</span></div></article>
      <article class="kpi-card"><span class="kpi-icon amber">${icons.alert}</span><div class="kpi-copy"><p>System alerts</p><strong>3</strong><span class="amber">Needs review</span></div></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="panel-heading"><div><p>Performance</p><h2>Weekly attendance trend</h2></div><span class="change-pill">+1.2%</span></div>${trendChart()}</article>
      <article class="panel"><div class="panel-heading"><div><p>This week</p><h2>Attendance by college</h2></div><button class="text-button" data-page="analytics">View details →</button></div>${collegeBars()}</article>
    </section>
    <section class="dashboard-bottom">
      <article class="panel"><div class="panel-heading"><div><p>Needs attention</p><h2>System status</h2></div></div><div class="status-list">
        <div class="status-row"><div><strong>Offline records queue</strong><p>All records synchronized</p></div><span class="status-badge neutral">0</span></div>
        <div class="status-row"><div><strong>Last automated backup</strong><p>Completed today at 02:00</p></div><span class="status-badge good">Healthy</span></div>
      </div></article>
      <article class="panel"><div class="panel-heading"><div><p>Audit trail</p><h2>Recent activity</h2></div></div><div class="activity-list">
        <div class="activity-row"><span class="activity-icon">✓</span><div><strong>Attendance corrected</strong><p>Prof. D. Reyes · 10:42</p></div><span class="status-badge neutral">Logged</span></div>
        <div class="activity-row"><span class="activity-icon">▤</span><div><strong>Document validated</strong><p>University Clinic · 09:15</p></div><span class="status-badge neutral">Logged</span></div>
        <div class="activity-row"><span class="activity-icon">⚙</span><div><strong>Alert threshold changed</strong><p>Administrator · 08:30</p></div><span class="status-badge neutral">Logged</span></div>
      </div></article>
    </section>
  </div></main>`;
}
function instructorDashboardView() {
  const roster = activeAttendanceRoster();
  const present = roster.filter((student) => student.status === "Present").length;
  const absent = roster.filter((student) => student.status === "Absent").length;
  const late = roster.filter((student) => student.status === "Late").length;
  const todayLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  const activeCourse = state.courses[state.activeCourseIndex] || state.courses[0];
  return `<main class="dashboard-page"><div class="page-content">
    ${pageHeading(`Welcome, ${escapeHtml(currentDisplayName())}`, `Instructor dashboard · ${todayLabel}`)}
    ${activeCourse ? `<p class="note">${escapeHtml(activeCourse.code)} · ${escapeHtml(activeCourse.section)} · ${escapeHtml(activeCourse.schedule)}</p>` : `<div class="parent-notice">No courses assigned yet. Add a course to start recording class attendance.</div>`}
    <section class="kpi-grid" aria-label="Today's attendance">
      <article class="kpi-card"><span class="kpi-icon">${icons.attendance}</span><div class="kpi-copy"><p>Present</p><strong>${present}</strong><span>Recorded today</span></div></article>
      <article class="kpi-card"><span class="kpi-icon amber">${icons.alert}</span><div class="kpi-copy"><p>Absent</p><strong>${absent}</strong><span class="amber">Needs review</span></div></article>
      <article class="kpi-card"><span class="kpi-icon blue">${icons.calendar}</span><div class="kpi-copy"><p>Late</p><strong>${late}</strong><span class="blue">Check-in required</span></div></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="panel-heading"><div><p>Attendance overview</p><h2>Weekly class attendance</h2></div><button class="text-button" data-page="reports">View report →</button></div>${trendChart()}</article>
      <article class="panel"><div class="panel-heading"><div><p>Today</p><h2>Assigned classes</h2></div></div>
        ${state.courses.map((course, index) => `<div class="status-row"><div><strong>${escapeHtml(course.code)} · ${escapeHtml(course.title)} · ${escapeHtml(course.section)}</strong><p>${escapeHtml(course.schedule)} · ${escapeHtml(course.room)}</p></div><button class="table-action" data-action="open-course-attendance" data-index="${index}">Take attendance</button></div>`).join("") || `<div class="empty-state">No courses are assigned yet. Contact your dean to schedule your classes.</div>`}
      </article>
    </section>
    <section class="panel"><div class="panel-heading"><div><p>Needs attention</p><h2>Student alerts</h2></div><button class="text-button" data-page="alerts">View alerts →</button></div>
      ${state.studentRecords.filter((student) => student.consecutive >= 3).map((student) => `<div class="status-row"><div><strong>${escapeHtml(student.name)}</strong><p>${escapeHtml(student.course)} · ${student.consecutive} consecutive absences</p></div><span class="status-badge">Review</span></div>`).join("") || `<div class="empty-state">No students currently meet the alert threshold.</div>`}
    </section>
  </div></main>`;
}
function classAttendanceView() {
  const course = state.courses[state.activeCourseIndex] || state.courses[0];
  if (!course) {
    const adminView = state.user.role === "Administrator";
    return `<main class="surface-page"><div class="page-content">${pageHeading(adminView ? "Live attendance" : "Class attendance", adminView ? "Record attendance for courses in your school" : "Record attendance for your assigned courses")}<section class="panel empty-state">${adminView ? "No courses are available yet. Add a course and enroll students under Courses & Schedules." : "No courses are assigned to your account yet. Add a course or contact your administrator."}</section></div></main>`;
  }
  const roster = activeAttendanceRoster();
  const count = (status) => roster.filter((student) => student.status === status).length;
  const rosterRows = roster.map((student, index) => ({ student, index }));
  const rosterYear = (student) => student.grade || student.year || "Year not set";
  const rosterSection = (student) => student.section || "Not set";
  const yearGroups = [...new Set(roster.map(rosterYear))].sort((a, b) => (
    (parseInt(a, 10) || 99) - (parseInt(b, 10) || 99) || a.localeCompare(b)
  ));
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading(state.user.role === "Administrator" ? "Live attendance" : "Class attendance", `${escapeHtml(course.code)} · ${escapeHtml(course.section)} · ${escapeHtml(course.schedule)}`)}
    ${course.recordedToday ? `<div class="parent-notice">Attendance for this course has already been recorded today. You can view it, but it cannot be submitted again.</div>` : ""}
    <section class="kpi-grid" aria-label="Attendance summary">
      <article class="kpi-card"><span class="kpi-icon">${icons.attendance}</span><div class="kpi-copy"><p>Present</p><strong>${count("Present")}</strong><span>Recorded today</span></div></article>
      <article class="kpi-card"><span class="kpi-icon amber">${icons.alert}</span><div class="kpi-copy"><p>Absent</p><strong>${count("Absent")}</strong><span class="amber">Needs review</span></div></article>
      <article class="kpi-card"><span class="kpi-icon blue">${icons.calendar}</span><div class="kpi-copy"><p>Late</p><strong>${count("Late")}</strong><span class="blue">After class start</span></div></article>
    </section>
    <section class="panel">
      <div class="panel-toolbar"><div class="toolbar-title"><p>Manual fallback</p><h2>Class roll</h2></div>${button("Export attendance", "export-attendance", "btn-secondary", "↓ ")}</div>
      <div class="attendance-roster-groups">
        ${yearGroups.map((year) => {
          const studentsInYear = rosterRows.filter(({ student }) => rosterYear(student) === year);
          const sections = [...new Set(studentsInYear.map(({ student }) => rosterSection(student)))]
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
          const studentCount = new Set(studentsInYear.map(({ student }) => student.id || student.studentNumber || student.name)).size;
          return `<details class="record-group year-record-group" open><summary><span class="record-group-heading"><span class="record-group-icon">${icons.accounts}</span><span><strong>${escapeHtml(year)}</strong><small>${studentCount} enrolled student${studentCount === 1 ? "" : "s"}</small></span></span></summary>
            <div class="record-group-content">${sections.map((section) => {
              const sectionRows = studentsInYear.filter(({ student }) => rosterSection(student) === section);
              const sectionLabel = section === "Not set" ? section : /^section\b/i.test(section) ? section : `Section ${section}`;
              return `<details class="record-group section-record-group" open><summary><span><strong>${escapeHtml(sectionLabel)}</strong><small>${sectionRows.length} enrolled student${sectionRows.length === 1 ? "" : "s"}</small></span></summary>
                <div class="table-wrap record-group-table"><table><thead><tr><th>Student</th><th>Student ID</th><th>Current status</th><th>Mark attendance</th></tr></thead><tbody>
                  ${sectionRows.map(({ student, index }) => `<tr><td><div class="user-cell"><span class="avatar">${initials(student.name)}</span><span>${escapeHtml(student.name)}</span></div></td><td>${escapeHtml(student.studentNumber || student.id)}</td><td><span class="status-badge ${student.status === "Present" ? "good" : student.status === "Absent" ? "" : "neutral"}">${escapeHtml(student.status)}</span></td><td><div class="attendance-actions">${["Present", "Absent", "Late"].map((status) => `<button class="table-action ${student.status === status ? "selected" : ""}" data-action="mark-attendance" data-index="${index}" data-status="${status}" ${course.recordedToday ? "disabled" : ""}>${status}</button>`).join("")}</div></td></tr>`).join("")}
                </tbody></table></div>
              </details>`;
            }).join("")}</div>
          </details>`;
        }).join("") || `<div class="empty-state">No students are enrolled in this course yet.</div>`}
      </div>
      <div class="attendance-footer"><div><strong>${course.recordedToday ? "Already recorded" : "Ready to record"}</strong><p>${course.recordedToday ? "Attendance is locked for today." : "Review the class roll before saving attendance."}</p></div>${button(course.recordedToday ? "Attendance recorded" : "Record attendance", "record-attendance", course.recordedToday ? "btn-secondary" : "btn-primary", "✓ ")}</div>
    </section>
  </div></main>`;
}
function coursesView() {
  const canManageCourses = ["Administrator", "Dean / Program Chair"].includes(state.user.role);
  const isInstructor = state.user.role === "Instructor";
  const isDean = state.user.role === "Dean / Program Chair";
  const title = isDean ? "Course schedules" : "Courses & schedules";
  const subtitle = isDean
    ? "Set course sections, schedules, instructors, and student rosters."
    : isInstructor
      ? "View your assigned courses and open a class to record attendance."
      : "Manage course schedules and assigned instructors.";
  return `<main class="surface-page"><div class="page-content">
    ${isInstructor
      ? `<div class="instructor-course-heading"><p class="eyebrow">Academic Year 2026-2027 · First Semester</p></div>`
      : pageHeading(title, subtitle, canManageCourses ? button("＋ Add course schedule", "add-course", "btn-primary") : "")}
    <section class="course-grid ${isInstructor ? "instructor-course-grid" : ""}">${state.courses.map((course, index) => `<article class="panel course-card ${isInstructor ? "instructor-course-card" : ""}"><p class="eyebrow">${escapeHtml(course.code)} · ${escapeHtml(course.section)}</p><h2>${escapeHtml(course.title)}</h2><div class="course-meta"><span>${icons.calendar}${escapeHtml(course.schedule)}</span><span>${icons.document}${escapeHtml(course.room)}</span>${isInstructor ? "" : `<span>${icons.accounts}${escapeHtml(course.instructorName || "Instructor not assigned")}</span>`}<span>${icons.accounts}${course.enrolled} enrolled students</span></div>${isInstructor ? `<button class="btn btn-secondary instructor-view-class" data-action="open-course-attendance" data-index="${index}">View class</button>` : canManageCourses ? `<button class="btn btn-secondary" data-action="edit-course" data-index="${index}">Edit schedule</button>` : ""}</article>`).join("") || `<article class="panel empty-state">No course schedules yet. Use Add course schedule to assign a section, instructor, and students.</article>`}</section>
  </div></main>`;
}
function instructorQueueView(title, subtitle, entries, actionLabel) {
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading(title, subtitle)}
    <section class="panel"><div class="panel-toolbar"><div class="toolbar-title"><p>Instructor workspace</p><h2>${title}</h2></div></div>
      ${entries.map((entry, index) => `<div class="status-row"><div><strong>${escapeHtml(entry.title)}</strong><p>${escapeHtml(entry.detail)}</p></div><span class="status-badge ${entry.status === "Complete" || entry.status === "Approved" ? "good" : "neutral"}">${escapeHtml(entry.status)}</span>${actionLabel ? `<button class="table-action" data-action="instructor-item" data-index="${index}" data-list="${title}">${actionLabel}</button>` : ""}</div>`).join("")}
      ${entries.length ? "" : `<div class="empty-state">No items to display.</div>`}
    </section>
  </div></main>`;
}
function absenceDocumentsView() {
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Absence documents", "Validate or return medical documents submitted for student absences")}
    <section class="panel"><div class="panel-heading"><div><p>Instructor review</p><h2>Submitted documents</h2></div></div>
      ${state.medicalCertificates.map((certificate, index) => `<div class="status-row"><div><strong>${escapeHtml(certificate.studentName)} · ${escapeHtml(certificate.studentNumber)}</strong><p>${escapeHtml(certificate.courseCode)} · ${escapeHtml(certificate.originalFilename)}${certificate.clinicQuery ? ` · Clinic query: ${escapeHtml(certificate.clinicQuery)}` : ""}</p></div><span class="status-badge ${certificate.status === "Validated" ? "good" : "neutral"}">${escapeHtml(certificate.status)}</span><div class="attendance-actions"><button class="table-action" data-action="validate-certificate" data-index="${index}" ${certificate.status === "Validated" ? "disabled" : ""}>Validate</button><button class="table-action" data-action="return-certificate" data-index="${index}" ${certificate.status === "Returned" ? "disabled" : ""}>Return</button></div></div>`).join("") || `<div class="empty-state">No absence documents have been submitted.</div>`}
    </section>
  </div></main>`;
}
function medicalCertificatesView() {
  if (state.user.role === "University Clinic") return clinicCertificateDeliveryView();
  if (state.user.role === "Student") {
    return `<main class="surface-page"><div class="page-content">
      ${pageHeading("Medical certificates", "Submit absence documentation and track clinic review", button("＋ Submit certificate", "open-student-certificate", "btn-primary"))}
      ${studentLinkNotice()}
      <section class="panel"><div class="panel-heading"><div><p>My submissions</p><h2>Certificate history</h2></div></div>
        ${state.medicalCertificates.map((certificate) => `<div class="status-row"><div><strong>${escapeHtml(certificate.originalFilename)}</strong><p>${escapeHtml(certificate.clinicName || "Clinic not specified")}${certificate.note ? ` · ${escapeHtml(certificate.note)}` : ""} · ${escapeHtml(new Date(certificate.createdAt).toLocaleDateString())}${certificate.clinic_query ? ` · Clinic query: ${escapeHtml(certificate.clinic_query)}` : ""}</p></div><span class="status-badge ${certificate.status === "Validated" || certificate.status === "Excused" ? "good" : certificate.status === "Returned" ? "" : "neutral"}">${escapeHtml(certificate.status)}</span></div>`).join("") || `<div class="empty-state">${state.studentRecord ? "No medical certificates submitted yet." : "Link your student ID to view your medical certificates."}</div>`}
      </section>
    </div></main>`;
  }
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Medical certificates", "Submit a certificate for a student absence or lateness", button("＋ Submit medical certificate", "open-certificate-submit", "btn-primary"))}
    <section class="panel"><div class="panel-heading"><div><p>Certificates</p><h2>Submission history</h2></div></div>
      ${state.medicalCertificates.map((certificate) => `<div class="status-row"><div><strong>${escapeHtml(certificate.studentName)} · ${escapeHtml(certificate.studentNumber)}</strong><p>${escapeHtml(certificate.courseCode)} · ${escapeHtml(certificate.originalFilename)}</p></div><span class="status-badge ${certificate.status === "Validated" ? "good" : "neutral"}">${escapeHtml(certificate.status)}</span></div>`).join("") || `<div class="empty-state">No medical certificates submitted yet.</div>`}
    </section>
  </div></main>`;
}
function clinicCertificateDeliveryView() {
  const pendingRequests = state.clinicRequests.filter((request) => (
    request.status !== "Resolved" && !(request.clinic_deliverables || []).length
  ));
  const recentDeliveries = state.clinicRequests.map((request) => {
    const delivery = request.clinic_deliverables?.[0]
      || (demoMode && request.status === "Resolved" && /\.pdf$/i.test(request.response || "")
        ? {
          original_filename: request.response,
          note: "",
          created_at: request.updated_at || request.created_at,
          storage_path: "",
        }
        : null);
    return delivery ? { request, delivery } : null;
  }).filter(Boolean).sort((a, b) => (
    new Date(b.delivery.created_at || 0).getTime() - new Date(a.delivery.created_at || 0).getTime()
  ));
  const requestCode = (request) => request.request_code || (
    request.created_at
      ? `MR-${new Date(request.created_at).getFullYear()}-${String(request.id).slice(0, 3).toUpperCase()}`
      : "Clinic request"
  );
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Medical certificates", "Issue certificates after acknowledgment and physical checkup")}
    <section class="clinic-delivery-layout">
      <article class="panel clinic-delivery-panel">
        <div class="toolbar-title"><p>Clinic deliverable</p><h2>Submit certificate to student</h2></div>
        <form id="clinic-certificate-delivery-form">
          <div class="field"><label for="clinic-delivery-request">Checked student request</label>
            <select id="clinic-delivery-request" name="request_id" class="select-control" required ${pendingRequests.length ? "" : "disabled"}>
              <option value="">${pendingRequests.length ? "Select request" : "No requests awaiting a certificate"}</option>
              ${pendingRequests.map((request) => `<option value="${escapeHtml(request.id)}">${escapeHtml(request.students?.name || "Student")} · ${escapeHtml(requestCode(request))}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label for="clinic-delivery-note">Message to student</label><textarea id="clinic-delivery-note" name="note" rows="2" maxlength="500" placeholder="Optional message about the certificate or physical checkup"></textarea></div>
          <div class="clinic-file-control"><label class="clinic-file-button" for="clinic-delivery-file">${icons.document}<span id="clinic-delivery-file-name">Attach signed certificate PDF</span></label><input id="clinic-delivery-file" class="sr-only" type="file" name="certificate" accept="application/pdf,.pdf" required ${pendingRequests.length ? "" : "disabled"}></div>
          <button type="submit" class="btn btn-primary" ${pendingRequests.length ? "" : "disabled"}>${icons.mark} Deliver certificate to student</button>
        </form>
      </article>
      <article class="panel clinic-deliverables-panel">
        <div class="panel-heading"><div><p>Issued documents</p><h2>Recent deliverables</h2></div><span class="status-badge good">${recentDeliveries.length} delivered</span></div>
        <div class="clinic-deliverable-list">${recentDeliveries.map(({ request, delivery }) => {
          const student = request.students || {};
          const deliveredAt = delivery.created_at
            ? new Date(delivery.created_at).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })
            : "";
          return `<div class="clinic-deliverable-row"><span class="clinic-deliverable-icon">${icons.document}</span><div><strong>${escapeHtml(student.name || "Student")}</strong><p>${escapeHtml(delivery.original_filename || "Signed certificate")}${deliveredAt ? ` · ${escapeHtml(deliveredAt)}` : ""}${delivery.note ? `<br>${escapeHtml(delivery.note)}` : ""}</p></div><span class="status-badge good">Delivered</span></div>`;
        }).join("") || `<div class="empty-state">No certificates have been delivered yet.</div>`}</div>
      </article>
    </section>
  </div></main>`;
}
function clinicRequestsView() {
  if (state.user.role === "Student") {
    return `<main class="surface-page"><div class="page-content">
      ${pageHeading("Clinic requests", "Send an enquiry to the University Clinic and track its response", button("＋ New clinic enquiry", "open-clinic-enquiry", "btn-primary"))}
      ${studentLinkNotice()}
      <section class="panel"><div class="panel-heading"><div><p>My enquiries</p><h2>Request history</h2></div></div>
        ${state.clinicRequests.map((request, index) => {
          const delivery = request.clinic_deliverables?.[0];
          return `<div class="status-row"><div><strong>${escapeHtml(request.subject)}</strong><p>${escapeHtml(request.message)} · ${escapeHtml(new Date(request.created_at).toLocaleDateString())}${request.response ? `<br>Clinic response: ${escapeHtml(request.response)}` : ""}${delivery?.note ? `<br>${escapeHtml(delivery.note)}` : ""}</p></div><span class="status-badge ${request.status === "Resolved" ? "good" : "neutral"}">${escapeHtml(request.status)}</span>${delivery?.storage_path || delivery?.file ? `<button class="table-action" data-action="download-clinic-deliverable" data-index="${index}">Download certificate</button>` : ""}</div>`;
        }).join("") || `<div class="empty-state">${state.studentRecord ? "You have not sent a clinic enquiry yet." : "Link your student ID to use clinic requests."}</div>`}
      </section>
    </div></main>`;
  }
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Clinic requests", "Review submitted medical certificates, attendance history, and instructor queries")}
    <section class="panel"><div class="panel-heading"><div><p>Medical certificates</p><h2>Clinic review queue</h2></div></div>
      ${state.medicalCertificates.map((certificate, index) => `<div class="status-row clinic-request-row"><div><strong>${escapeHtml(certificate.studentName)} · ${escapeHtml(certificate.studentNumber)}</strong><p>${escapeHtml(certificate.courseCode || "Attendance appeal")} · ${escapeHtml(certificate.originalFilename)} · ${escapeHtml(certificate.status)}${certificate.clinicQuery ? ` · Query: ${escapeHtml(certificate.clinicQuery)}` : ""}</p></div><div class="attendance-actions"><button class="table-action" data-action="download-certificate" data-index="${index}">Download</button><button class="table-action" data-action="view-attendance-history" data-index="${index}">Attendance history</button><button class="table-action" data-action="validate-certificate" data-index="${index}" ${certificate.status === "Validated" ? "disabled" : ""}>Validate</button><button class="table-action" data-action="return-certificate" data-index="${index}" ${certificate.status === "Returned" ? "disabled" : ""}>Return</button><button class="table-action" data-action="forward-certificate" data-index="${index}">Forward query</button></div></div>`).join("") || `<div class="empty-state">There are no medical certificate requests.</div>`}
    </section>
    ${state.user.role === "University Clinic" ? `<section class="panel"><div class="panel-heading"><div><p>Student enquiries</p><h2>Clinic enquiry queue</h2></div></div>
      ${state.clinicRequests.map((request, index) => `<div class="status-row"><div><strong>${escapeHtml(request.subject)} · ${escapeHtml(request.students?.name || "Student")} (${escapeHtml(request.students?.student_number || "")})</strong><p>${escapeHtml(request.message)}${request.response ? `<br>Response: ${escapeHtml(request.response)}` : ""}</p></div><span class="status-badge ${request.status === "Resolved" ? "good" : "neutral"}">${escapeHtml(request.status)}</span><button class="table-action" data-action="respond-clinic-request" data-index="${index}">Respond</button></div>`).join("") || `<div class="empty-state">There are no clinic enquiries.</div>`}
    </section>` : ""}
  </div></main>`;
}
function studentLinkNotice() {
  if (state.studentRecord) return "";
  return `<div class="parent-notice" role="status"><span aria-hidden="true">ⓘ</span><span>Your account is not linked to a student record yet. Ask an administrator to set your account's ID number to your student number, then sign in again.</span></div>`;
}
function studentDashboardView() {
  const total = state.studentAttendance.length;
  const attended = state.studentAttendance.filter((record) => ["Present", "Late"].includes(record.status)).length;
  const latest = state.studentAttendance[0];
  const openAlerts = state.studentAttendance.filter((record) => ["Absent", "Late"].includes(record.status) && !record.acknowledged).length;
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading(`Welcome, ${escapeHtml(currentDisplayName())}`, "Your attendance and student services")}
    ${studentLinkNotice()}
    ${state.studentRecord ? `<div class="parent-notice"><span aria-hidden="true">ⓘ</span><span>Student ID ${escapeHtml(state.studentRecord.student_number)} · ${escapeHtml(state.studentRecord.grade)} · Section ${escapeHtml(state.studentRecord.section)}. Your personal records are shown below.</span></div>` : ""}
    <section class="kpi-grid" aria-label="My attendance summary">
      <article class="kpi-card"><span class="kpi-icon">${icons.attendance}</span><div class="kpi-copy"><p>Attendance rate</p><strong>${total ? `${Math.round(attended / total * 100)}%` : "—"}</strong><span>Based on recorded sessions</span></div></article>
      <article class="kpi-card"><span class="kpi-icon blue">${icons.calendar}</span><div class="kpi-copy"><p>Last status</p><strong>${escapeHtml(latest?.status || "—")}</strong><span>${latest ? escapeHtml(formatAttendanceDate(latest.date)) : "No records yet"}</span></div></article>
      <article class="kpi-card"><span class="kpi-icon amber">${icons.alert}</span><div class="kpi-copy"><p>Alerts to review</p><strong>${openAlerts}</strong><span class="amber">Absence and late alerts</span></div></article>
      <article class="kpi-card"><span class="kpi-icon">${icons.medical}</span><div class="kpi-copy"><p>Clinic requests</p><strong>${state.clinicRequests.length}</strong><span>Enquiry history</span></div></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="panel-heading"><div><p>Recent records</p><h2>My attendance</h2></div><button class="text-button" data-page="my-attendance">View all →</button></div>
        ${state.studentAttendance.slice(0, 5).map((record) => `<div class="status-row"><div><strong>${escapeHtml(formatAttendanceDate(record.date))} · ${escapeHtml(record.course)}</strong><p>${record.checkIn ? `Check-in ${escapeHtml(record.checkIn)}` : "No check-in time recorded"}</p></div><span class="status-badge ${record.status === "Present" || record.status === "Excused" ? "good" : "neutral"}">${escapeHtml(record.status)}</span></div>`).join("") || `<div class="empty-state">${state.studentRecord ? "No attendance has been recorded yet." : "Link your student ID to load your attendance."}</div>`}
      </article>
      <article class="panel"><div class="panel-heading"><div><p>Student services</p><h2>Quick actions</h2></div></div>
        <div class="status-row"><div><strong>Medical certificate</strong><p>Submit documentation for an absence or late arrival.</p></div><button class="table-action" data-action="open-student-certificate">Open</button></div>
        <div class="status-row"><div><strong>Clinic enquiry</strong><p>Ask the University Clinic a question.</p></div><button class="table-action" data-action="open-clinic-enquiry">New enquiry</button></div>
        <div class="status-row"><div><strong>Alerts</strong><p>Review and acknowledge attendance alerts.</p></div><button class="table-action" data-page="alerts">View alerts</button></div>
      </article>
    </section>
  </div></main>`;
}
function studentAttendanceView() {
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("My attendance", "Review your recorded attendance and submit absence documentation", button("Export attendance", "export-student-attendance", "btn-primary", "↓ "))}
    ${studentLinkNotice()}
    <section class="panel"><div class="panel-toolbar"><div class="toolbar-title"><p>Personal record</p><h2>Attendance history</h2></div></div>
      <div class="table-wrap"><table><thead><tr><th>Date</th><th>Course</th><th>Check-in</th><th>Status</th><th>Action</th></tr></thead><tbody>
      ${state.studentAttendance.map((record, index) => `<tr><td>${escapeHtml(formatAttendanceDate(record.date))}</td><td>${escapeHtml(record.course)}</td><td>${escapeHtml(record.checkIn || "—")}</td><td><span class="status-badge ${record.status === "Present" || record.status === "Excused" ? "good" : "neutral"}">${escapeHtml(record.status)}</span></td><td>${["Absent", "Late"].includes(record.status) ? `<button class="table-action" data-action="appeal-attendance" data-index="${index}" ${!state.studentRecord || record.source !== "course_attendance_id" ? 'disabled title="Only course attendance has an assigned instructor for this review flow"' : ""}>Submit appeal</button>` : "—"}</td></tr>`).join("") || `<tr><td colspan="5"><div class="empty-state">${state.studentRecord ? "No attendance records were found." : "Link your student ID to load attendance."}</div></td></tr>`}
      </tbody></table></div>
    </section>
  </div></main>`;
}
function studentAlertsView() {
  const alerts = state.studentAttendance
    .map((record, index) => ({ ...record, index }))
    .filter((record) => ["Absent", "Late"].includes(record.status));
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Alerts", "Attendance alerts for your student record")}
    ${studentLinkNotice()}
    <section class="panel"><div class="panel-heading"><div><p>Personal alerts</p><h2>Absences and late arrivals</h2></div><span class="role-pill">${alerts.filter((item) => !item.acknowledged).length} to review</span></div>
      ${alerts.map((record) => `<div class="status-row"><div><strong>${escapeHtml(record.status)} · ${escapeHtml(formatAttendanceDate(record.date))}</strong><p>${escapeHtml(record.course)}${record.checkIn ? ` · Checked in ${escapeHtml(record.checkIn)}` : ""}</p></div><button class="table-action" data-action="acknowledge-student-alert" data-index="${record.index}" ${record.acknowledged ? "disabled" : ""}>${record.acknowledged ? "Acknowledged" : "Acknowledge"}</button></div>`).join("") || `<div class="empty-state">${state.studentRecord ? "You have no attendance alerts." : "Link your student ID to view alerts."}</div>`}
    </section>
    ${notificationsPanel()}
  </div></main>`;
}
function interventionsView() {
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Interventions", "Follow up on absences and lateness, including parent acknowledgement")}
    <section class="panel"><div class="panel-heading"><div><p>Attendance follow-up</p><h2>Students requiring support</h2></div></div>
      ${state.interventionItems.map((item, index) => {
        const intervention = state.interventions.find((row) => row.course_attendance_id === item.id);
        return `<div class="status-row"><div><strong>${escapeHtml(item.studentName)} · ${escapeHtml(item.studentNumber || "")}</strong><p>${escapeHtml(item.courseCode)} · ${escapeHtml(item.courseTitle)} · ${escapeHtml(item.date)} · ${escapeHtml(item.status)}</p><p>${intervention ? `Intervention: ${escapeHtml(intervention.note)}` : "No intervention added yet."}</p></div><span class="status-badge ${item.parentAcknowledged ? "good" : ""}">${item.parentAcknowledged ? "Parent acknowledged" : "Awaiting parent acknowledgement"}</span><button class="table-action" data-action="add-intervention" data-index="${index}">${intervention ? "Add follow-up" : "Add intervention"}</button></div>`;
      }).join("") || `<div class="empty-state">No absences or late arrivals need follow-up.</div>`}
    </section>
  </div></main>`;
}
function parentDashboardView() {
  const todayLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(new Date());
  const childrenMarkup = state.children.map((child) => `<article class="panel child-card">
    <div class="child-card-header"><span class="avatar">${initials(child.name)}</span><div class="child-identity"><h2>${escapeHtml(child.name)}</h2><p>${escapeHtml(child.year)} · Student ID ${escapeHtml(child.studentId)}</p></div>
      <span class="status-badge ${child.status === "Present" ? "good" : ""}">${child.status === "Present" ? "●" : "◷"} ${escapeHtml(child.status)} today</span>
    </div>
    <div class="child-stats"><div><span>Check-in time</span><strong>${escapeHtml(child.checkIn)}</strong></div><div><span>Attendance this month</span><strong>${escapeHtml(child.rate)}</strong></div><div><span>Attendance status</span><strong>${escapeHtml(child.status)}</strong></div></div>
    <div class="child-history"><h3>Recent attendance</h3>${child.recent.map((record, recordIndex) => `<div class="child-history-row"><div><strong>${escapeHtml(record.date)}</strong><span>${escapeHtml(record.date === "Today" ? weekday : record.day)} · ${escapeHtml(record.detail)}</span></div><span class="status-badge ${record.status === "Present" || record.status === "Excused" ? "good" : ""}">${escapeHtml(record.status)}</span>${["Absent", "Late"].includes(record.status) ? `<button class="table-action" data-action="acknowledge-parent" data-child-index="${state.children.indexOf(child)}" data-record-index="${recordIndex}" ${record.acknowledged ? "disabled" : ""}>${record.acknowledged ? "Acknowledged" : "Acknowledge"}</button>` : ""}</div>`).join("")}</div>
  </article>`).join("");
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Children's attendance", "Check your children's attendance status and recent check-ins", `<span class="parent-date">Today · ${todayLabel}</span>`)}
    <div class="parent-notice"><span aria-hidden="true">ⓘ</span><span>${demoMode ? "Local attendance preview only. No real student data is loaded." : backend.connected ? "Attendance is loaded from Supabase for children linked to your account. Contact the school if a record looks incorrect." : "Attendance is available after the Supabase project has been configured."}</span></div>
    <section class="children-grid" aria-label="Linked children">${childrenMarkup || `<article class="panel empty-state">No children are linked to this parent account yet. Ask a school administrator to link student records.</article>`}</section>
    <p class="note parent-demo-note">${demoMode ? "This attendance is generated locally for preview." : "Attendance is provided by Supabase and restricted to students linked to this parent account."}</p>
  </div></main>`;
}
function usersView() {
  const filtered = state.users.filter((user) => `${user.name} ${user.username || ""} ${user.idNumber || ""} ${user.email || ""} ${user.role} ${user.status}`.toLowerCase().includes(state.search.toLowerCase()));
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("User accounts", demoMode ? `${state.users.length} local accounts` : `${state.users.length} Supabase accounts · Manage access and account status`, button("＋ Create account", "add-user", "btn-primary"))}
    <section class="panel">
      <div class="parent-notice"><span aria-hidden="true">ⓘ</span><span>${demoMode ? "Local accounts only. Changes stay in this browser session and are not saved." : "Create login accounts here with a temporary password, or assign a role to an existing Supabase Auth account."}</span></div>
      <div class="panel-toolbar"><div class="toolbar-title"><p>Access management</p><h2>Users and roles</h2></div><div class="toolbar-actions"><input class="search-input" type="search" id="user-search" placeholder="Search users..." value="${escapeHtml(state.search)}" aria-label="Search users">${button("Export accounts", "export-users", "btn-secondary")}</div></div>
      <div class="table-wrap"><table><thead><tr><th>User</th><th>Username</th><th>ID number</th>${demoMode ? "" : "<th>Email</th>"}<th>Role</th><th>Status</th><th>Action</th></tr></thead><tbody>
      ${filtered.length ? filtered.map((user) => `<tr><td><div class="user-cell"><span class="avatar">${initials(user.name)}</span><span class="user-name">${escapeHtml(user.name)}</span></div></td><td>${escapeHtml(user.username || "—")}</td><td>${escapeHtml(user.idNumber || "—")}</td>${demoMode ? "" : `<td>${escapeHtml(user.email)}</td>`}<td><span class="role-pill">${escapeHtml(user.role)}</span></td><td><span class="state-pill ${user.status === "Suspended" ? "suspended" : ""}">${user.status}</span></td><td><div class="attendance-actions"><button class="table-action" data-action="edit-account" data-index="${state.users.indexOf(user)}">Edit</button><button class="table-action" data-action="toggle-user" data-index="${state.users.indexOf(user)}" ${user.id === state.user.id ? "disabled title=\"You cannot suspend your own account\"" : ""}>${user.status === "Active" ? "Suspend" : "Reactivate"}</button></div></td></tr>`).join("") : `<tr><td colspan="${demoMode ? "6" : "7"}"><div class="empty-state">No accounts match your search.</div></td></tr>`}
      </tbody></table></div>
    </section>
  </div></main>`;
}
function studentRecordsView() {
  if (state.user.role === "University Clinic") return clinicRecordsDashboardView();
  const isDean = state.user.role === "Dean / Program Chair";
  const selected = state.studentRecordFilters;
  const valueFor = (student, key) => student[key] || (key === "studentId" ? student.id : key === "instructorId" ? student.faculty : student.course);
  const distinct = (key) => {
    const options = new Map();
    state.studentRecords.forEach((record) => {
      const value = valueFor(record, key);
      if (!value || options.has(value)) return;
      options.set(value, {
        value,
        label: key === "studentId"
          ? `${record.name} · ${record.studentNumber || record.id}`
          : key === "instructorId"
            ? record.faculty
            : record.course,
      });
    });
    return [...options.values()].sort((a, b) => a.label.localeCompare(b.label));
  };
  const yearLabel = (record) => record.grade || record.year || "Year not set";
  const sectionValue = (record) => record.section || "Not set";
  const yearOptions = [...new Set(state.studentRecords.map(yearLabel))]
    .sort((a, b) => (parseInt(a, 10) || 99) - (parseInt(b, 10) || 99) || a.localeCompare(b));
  const sectionOptions = [...new Set(state.studentRecords
    .filter((record) => !selected.year || yearLabel(record) === selected.year)
    .map(sectionValue))]
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const records = state.studentRecords.filter((record) => (
    (!selected.student || valueFor(record, "studentId") === selected.student)
    && (!selected.instructor || valueFor(record, "instructorId") === selected.instructor)
    && (!selected.course || valueFor(record, "courseId") === selected.course)
    && (!selected.year || yearLabel(record) === selected.year)
    && (!selected.section || sectionValue(record) === selected.section)
  ));
  const candidates = records.filter((student) => student.consecutive >= 3);
  const recordTable = (groupRecords) => groupRecords.length ? `<div class="table-wrap record-group-table"><table><thead><tr><th>Student</th><th>Faculty / Instructor</th><th>Course</th><th>Attendance</th><th>Absences</th><th>Consecutive</th><th>Standing</th></tr></thead><tbody>
    ${groupRecords.map((student) => `<tr><td><div class="user-cell"><span class="avatar">${initials(student.name)}</span><span><strong>${escapeHtml(student.name)}</strong><br><small>${escapeHtml(student.studentNumber || student.id)}</small></span></div></td><td>${escapeHtml(student.faculty)}</td><td>${escapeHtml(student.course)}</td><td>${student.attendance}%</td><td>${student.absences}</td><td><span class="${student.consecutive >= 3 ? "status-badge" : "status-badge neutral"}">${student.consecutive}</span></td><td><span class="status-badge ${student.standing === "Good" ? "good" : ""}">${escapeHtml(student.standing)}</span></td></tr>`).join("")}
    </tbody></table></div>` : `<div class="empty-state">No student records are available.</div>`;
  const yearGroups = [...new Set(records.map(yearLabel))].sort((a, b) => (
    (parseInt(a, 10) || 99) - (parseInt(b, 10) || 99) || a.localeCompare(b)
  ));
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Student records", isDean ? "Filter attendance by student, instructor, course, year, or section." : "View student attendance records and identify dropout candidates")}
    ${isDean ? `<section class="record-filters" aria-label="Filter student attendance records">
      <label>Student<select id="record-filter-student" class="select-control"><option value="">All students</option>${distinct("studentId").map((item) => `<option value="${escapeHtml(item.value)}" ${selected.student === item.value ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</select></label>
      <label>Faculty / Instructor<select id="record-filter-instructor" class="select-control"><option value="">All instructors</option>${distinct("instructorId").map((item) => `<option value="${escapeHtml(item.value)}" ${selected.instructor === item.value ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</select></label>
      <label>Course<select id="record-filter-course" class="select-control"><option value="">All courses</option>${distinct("courseId").map((item) => `<option value="${escapeHtml(item.value)}" ${selected.course === item.value ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</select></label>
      <label>Year level<select id="record-filter-year" class="select-control"><option value="">All years</option>${yearOptions.map((year) => `<option value="${escapeHtml(year)}" ${selected.year === year ? "selected" : ""}>${escapeHtml(year)}</option>`).join("")}</select></label>
      <label>Section<select id="record-filter-section" class="select-control"><option value="">All sections</option>${sectionOptions.map((section) => `<option value="${escapeHtml(section)}" ${selected.section === section ? "selected" : ""}>${escapeHtml(section === "Not set" ? section : /^section\b/i.test(section) ? section : `Section ${section}`)}</option>`).join("")}</select></label>
    </section>` : ""}
    <section class="kpi-grid" aria-label="Student record statistics">
      <article class="kpi-card"><span class="kpi-icon">${icons.accounts}</span><div class="kpi-copy"><p>Students in view</p><strong>${new Set(records.map((record) => record.studentId || record.id)).size}</strong><span>Current records</span></div></article>
      <article class="kpi-card"><span class="kpi-icon amber">${icons.alert}</span><div class="kpi-copy"><p>Dropout candidates</p><strong>${candidates.length}</strong><span class="amber">3 consecutive absences</span></div></article>
      <article class="kpi-card"><span class="kpi-icon">${icons.attendance}</span><div class="kpi-copy"><p>Students to monitor</p><strong>${records.filter((student) => student.standing === "Monitor").length}</strong><span>Approaching threshold</span></div></article>
    </section>
    ${isDean ? `<section class="record-groups" aria-label="Attendance grouped by year and section">
      ${yearGroups.map((year) => {
        const yearRecords = records.filter((record) => yearLabel(record) === year);
        const sections = [...new Set(yearRecords.map(sectionValue))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
        return `<details class="record-group year-record-group" open><summary><span class="record-group-heading"><span class="record-group-icon">${icons.accounts}</span><span><strong>${escapeHtml(year)}</strong><small>${yearRecords.length} attendance record${yearRecords.length === 1 ? "" : "s"} · ${new Set(yearRecords.map((record) => record.studentId || record.id)).size} student${new Set(yearRecords.map((record) => record.studentId || record.id)).size === 1 ? "" : "s"}</small></span></span></summary>
          <div class="record-group-content">${sections.map((section) => {
            const sectionRecords = yearRecords.filter((record) => sectionValue(record) === section);
            const label = section === "Not set" ? section : /^section\b/i.test(section) ? section : `Section ${section}`;
            return `<details class="record-group section-record-group" open><summary><span><strong>${escapeHtml(label)}</strong><small>${sectionRecords.length} attendance record${sectionRecords.length === 1 ? "" : "s"}</small></span></summary>${recordTable(sectionRecords)}</details>`;
          }).join("")}</div>
        </details>`;
      }).join("") || `<section class="panel"><div class="empty-state">No student records match the selected filters.</div></section>`}
    </section>` : `<section class="panel"><div class="panel-toolbar"><div class="toolbar-title"><p>Attendance records</p><h2>Student list</h2></div></div>${recordTable(records) || `<div class="empty-state">No student records are available.</div>`}</section>`}
  </div></main>`;
}
function clinicRecordsDashboardView() {
  const checkups = state.clinicRequests.filter((request) => ["New", "In review"].includes(request.status)).length;
  const delivered = state.clinicRequests.filter((request) => request.status === "Resolved" && /\.pdf$/i.test(request.response || "")).length;
  const query = state.search.trim().toLowerCase();
  const requests = state.clinicRequests.filter((request) => {
    const student = request.students || {};
    return [
      request.request_code,
      request.subject,
      request.message,
      request.response,
      request.status,
      student.name,
      student.student_number,
      student.program,
      student.grade,
      student.section,
    ].some((value) => String(value || "").toLowerCase().includes(query));
  });
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Clinic student records", "Dated medical-assistance requests and certificate deliverables")}
    <section class="clinic-summary-grid" aria-label="Clinic request summary">
      <article class="clinic-summary-card"><span class="kpi-icon">${icons.document}</span><div><p>Total requests</p><strong>${state.clinicRequests.length}</strong><span>Logged with dates</span></div></article>
      <article class="clinic-summary-card"><span class="kpi-icon amber">${icons.medical}</span><div><p>For checkup</p><strong>${checkups}</strong><span>Requires clinic action</span></div></article>
      <article class="clinic-summary-card"><span class="kpi-icon blue">${icons.mark}</span><div><p>Certificates delivered</p><strong>${delivered}</strong><span>Available to students</span></div></article>
    </section>
    <section class="panel clinic-records-panel">
      <div class="panel-toolbar"><div class="toolbar-title"><p>Student services</p><h2>Clinic request register</h2></div><label class="clinic-search"><span class="sr-only">Search clinic requests</span><input id="clinic-record-search" class="search-input" type="search" value="${escapeHtml(state.search)}" placeholder="Search request, student, ID, program, year, or section"></label></div>
      <div class="table-wrap"><table><thead><tr><th>Request / Logged date</th><th>Student</th><th>Program</th><th>Year / Section</th><th>Assistance requested</th><th>Deliverable</th><th>Status</th></tr></thead><tbody>
      ${requests.map((request) => {
        const student = request.students || {};
        const loggedAt = request.created_at ? new Date(request.created_at) : null;
        const requestCode = request.request_code || (loggedAt ? `MR-${loggedAt.getFullYear()}-${String(request.id).slice(0, 3).toUpperCase()}` : "—");
        const deliveredAt = request.updated_at ? new Date(request.updated_at) : null;
        const hasCertificate = request.status === "Resolved" && /\.pdf$/i.test(request.response || "");
        const deliverable = hasCertificate ? request.response : "Not yet issued";
        const statusLabel = hasCertificate
          ? "Certificate delivered"
          : request.status === "New"
            ? "Pending acknowledgment"
            : request.status === "In review" && /checkup scheduled/i.test(request.response || "")
              ? "Checkup scheduled"
              : request.status;
        const dateLabel = loggedAt
          ? loggedAt.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })
          : "—";
        const deliveryDateLabel = hasCertificate && deliveredAt
          ? deliveredAt.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })
          : "";
        return `<tr><td><strong>${escapeHtml(requestCode)}</strong><br><small>${escapeHtml(dateLabel)}</small></td><td><strong>${escapeHtml(student.name || "Student")}</strong><br><small>${escapeHtml(student.student_number || "")}</small></td><td>${escapeHtml(student.program || "—")}</td><td>${escapeHtml(student.grade || "—")}<br><small>Section ${escapeHtml(student.section || "—")}</small></td><td>${escapeHtml(request.subject)}</td><td>${escapeHtml(deliverable)}${deliveryDateLabel ? `<br><small>${escapeHtml(deliveryDateLabel)}</small>` : ""}</td><td><span class="status-badge ${hasCertificate ? "good" : "neutral"}">${escapeHtml(statusLabel)}</span></td></tr>`;
      }).join("") || `<tr><td colspan="7"><div class="empty-state">No clinic requests match your search.</div></td></tr>`}
      </tbody></table></div>
    </section>
  </div></main>`;
}
function notificationsPanel() {
  const unread = state.notifications.filter((notification) => !notification.read_at).length;
  return `<section class="panel notification-panel"><div class="panel-heading"><div><p>In-app updates</p><h2>Notifications</h2></div><div class="attendance-actions"><span class="role-pill">${unread} unread</span><button class="table-action" data-action="refresh-workflow">Refresh</button></div></div>
    ${state.notifications.map((notification, index) => `<article class="notification-row ${notification.read_at ? "read" : "unread"}"><div><strong>${escapeHtml(notification.title)}</strong><p>${escapeHtml(notification.message)}</p><small>${escapeHtml(new Date(notification.created_at).toLocaleString())}</small></div>${notification.read_at ? `<span class="status-badge good">Read</span>` : `<button class="table-action" data-action="mark-notification-read" data-index="${index}">Mark read</button>`}</article>`).join("") || `<div class="empty-state">You're all caught up. New updates will appear here.</div>`}
  </section>`;
}
function medicalAppealsPanel() {
  const isDean = state.user.role === "Dean / Program Chair";
  return `<section class="panel"><div class="panel-heading"><div><p>External-clinic documentation</p><h2>${isDean ? "Appeals awaiting Dean review" : "Appeals awaiting instructor acknowledgement"}</h2></div><span class="role-pill">${state.studentAppeals.length} pending</span></div>
    ${state.studentAppeals.map((appeal, index) => `<div class="status-row"><div><strong>${escapeHtml(appeal.studentName)} · ${escapeHtml(appeal.studentNumber)}</strong><p>${escapeHtml(appeal.courseCode)} · ${escapeHtml(appeal.courseTitle)} · ${escapeHtml(appeal.clinicName)}</p><p>${escapeHtml(appeal.originalFilename)}${appeal.note ? ` · ${escapeHtml(appeal.note)}` : ""}</p></div><span class="status-badge neutral">${escapeHtml(appeal.status)}</span><div class="attendance-actions"><button class="table-action" data-action="download-medical-appeal" data-index="${index}">View certificate</button><button class="table-action" data-action="${isDean ? "acknowledge-medical-appeal" : "acknowledge-instructor-appeal"}" data-index="${index}">${isDean ? "Acknowledge for instructor" : "Acknowledge & excuse"}</button></div></div>`).join("") || `<div class="empty-state">No medical appeals are awaiting your review.</div>`}
  </section>`;
}
function alertsView() {
  const role = state.user.role;
  if (role === "Dean / Program Chair") {
    return `<main class="surface-page"><div class="page-content">
      ${pageHeading("Attendance alerts", "Review one-, two-, and three-consecutive recorded class absences. Acknowledgement notifies linked parents.")}
      <section class="panel"><div class="panel-heading"><div><p>Recorded class meetings</p><h2>Consecutive absence alerts</h2></div><span class="role-pill">${state.deanAttendanceAlerts.length} alert${state.deanAttendanceAlerts.length === 1 ? "" : "s"}</span></div>
        ${state.deanAttendanceAlerts.map((alert, index) => `<div class="status-row"><div><strong>${escapeHtml(alert.student_name)} · ${escapeHtml(alert.student_number)}</strong><p>${escapeHtml(alert.course_code)} · ${escapeHtml(alert.course_title)} · ${escapeHtml(alert.instructor_name)} · ${escapeHtml(formatAttendanceDate(alert.attendance_date))}</p></div><span class="status-badge ${alert.absence_streak === 3 ? "" : "neutral"}">${alert.absence_streak} consecutive absent meeting${alert.absence_streak === 1 ? "" : "s"}</span><div class="attendance-actions">${alert.acknowledgement_id ? `<span class="status-badge good">Acknowledged</span>` : `<button class="table-action" data-action="acknowledge-dean-alert" data-index="${index}">Acknowledge</button>`}${alert.absence_streak === 3 && alert.acknowledgement_id ? alert.dropout_slip_sent_at ? `<span class="status-badge good">Slip sent</span>` : `<button class="table-action" data-action="send-dropout-slip" data-index="${index}">Send dropout slip</button>` : ""}</div></div>`).join("") || `<div class="empty-state">No consecutive absence alerts from recorded class meetings.</div>`}
      </section>
      ${medicalAppealsPanel()}
      ${notificationsPanel()}
    </div></main>`;
  }
  if (role === "Instructor") {
    return `<main class="surface-page"><div class="page-content">${pageHeading("Alerts", "Review Dean decisions, student appeals, and attendance notifications")}${medicalAppealsPanel()}${notificationsPanel()}</div></main>`;
  }
  if (role === "University Clinic") {
    const pending = state.clinicRequests.filter((request) => request.status !== "Resolved").length;
    return `<main class="surface-page"><div class="page-content">${pageHeading("Clinic alerts", `${pending} clinic request${pending === 1 ? "" : "s"} need follow-up`)}<section class="panel"><div class="panel-heading"><div><p>Request queue</p><h2>Requests needing attention</h2></div></div>${state.clinicRequests.filter((request) => request.status !== "Resolved").map((request) => `<div class="status-row"><div><strong>${escapeHtml(request.subject)} · ${escapeHtml(request.students?.name || "Student")}</strong><p>${escapeHtml(request.message)}</p></div><span class="status-badge neutral">${escapeHtml(request.status)}</span><button class="table-action" data-page="clinic-requests">Open request</button></div>`).join("") || `<div class="empty-state">No clinic requests need follow-up.</div>`}</section>${notificationsPanel()}</div></main>`;
  }
  if (role === "Parent / Guardian") {
    return `<main class="surface-page"><div class="page-content">${pageHeading("Alerts", "Updates about attendance acknowledgement and student services")}${notificationsPanel()}</div></main>`;
  }
  const candidates = state.studentRecords.filter((student) => student.consecutive >= 3);
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Alerts", "Attendance alerts and system updates")}
    <section class="kpi-grid" aria-label="Alert statistics">
      <article class="kpi-card"><span class="kpi-icon amber">${icons.alert}</span><div class="kpi-copy"><p>Dropout candidates</p><strong>${candidates.length}</strong><span class="amber">3 consecutive absences</span></div></article>
      <article class="kpi-card"><span class="kpi-icon">${icons.attendance}</span><div class="kpi-copy"><p>Students to monitor</p><strong>${state.studentRecords.filter((student) => student.standing === "Monitor").length}</strong><span>Approaching threshold</span></div></article>
    </section>
    <section class="panel"><div class="panel-heading"><div><p>Attendance alerts</p><h2>Dropout candidates</h2></div><span class="role-pill">${candidates.length} alert${candidates.length === 1 ? "" : "s"}</span></div>
      ${candidates.length ? candidates.map((student) => `<div class="status-row"><div><strong>${escapeHtml(student.name)}</strong><p>${escapeHtml(student.course)} · ${escapeHtml(student.faculty)}</p></div><span class="status-badge">${student.consecutive} consecutive absences</span></div>`).join("") : `<div class="empty-state">No students currently meet the three-consecutive-absence threshold.</div>`}
    </section>
    ${notificationsPanel()}
  </div></main>`;
}
function analyticsView() {
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Analytics reports", "Review campus-wide trends, performance indicators, and operational insights", button("↓ Export analytics", "export-analytics", "btn-primary"))}
    <section class="panel">
      <div class="analytics-overview"><div class="toolbar-title"><p>Visual analytics</p><h2>Campus performance overview</h2></div><label class="checkline">Reporting period <select id="period-select" aria-label="Reporting period"><option>This month</option><option ${state.period === "This semester" ? "selected" : ""}>This semester</option><option>This academic year</option></select></label></div>
      <div class="analytics-grid">
        <article class="panel"><div class="panel-heading"><div><p>Attendance</p><h2>Campus attendance trend</h2></div><div><strong class="metric-total">94%</strong><span class="change-pill"> +2.1%</span></div></div>${trendChart(true)}</article>
        <article class="panel"><div class="panel-heading"><div><p>Early warning</p><h2>Students at dropout threshold</h2></div><strong class="metric-total">23</strong></div><div class="risk-list">
          <div class="risk-row"><span>Arts & Sciences</span><strong>8</strong></div><div class="risk-row"><span>Engineering</span><strong>6</strong></div><div class="risk-row"><span>Education</span><strong>5</strong></div><div class="risk-row"><span>Business</span><strong>4</strong></div>
        </div><p class="note">Reference metric. The design flags three consecutive absences.</p></article>
      </div>
      <div class="distribution-grid">
        <article class="panel"><div class="panel-heading"><div><p>Accounts</p><h2>User distribution</h2></div><strong class="metric-total">1,462</strong></div>
          <div class="distribution-row"><span>Students</span><strong>1,284</strong></div><div class="distribution-row"><span>Instructors</span><strong>126</strong></div><div class="distribution-row"><span>Deans</span><strong>18</strong></div><div class="distribution-row"><span>Clinic & Admin</span><strong>34</strong></div>
        </article>
        <article class="panel"><div class="panel-heading"><div><p>Documents</p><h2>Medical certificate outcomes</h2></div><span class="role-pill">86 processed</span></div>
          <div class="distribution-row"><span>Validated</span><strong>68</strong></div><div class="distribution-row"><span>Pending</span><strong>12</strong></div><div class="distribution-row"><span>Returned</span><strong>6</strong></div><p class="note">Average validation time: 1.8 days · 0.6 day faster</p>
        </article>
      </div>
    </section>
    <section class="report-grid">
      ${[
        ["Campus attendance analytics", "Attendance rates and trends across colleges, programs, and terms"],
        ["User activity analytics", "Active accounts, role distribution, and system engagement"],
        ["Dropout-risk analytics", "Consecutive absences, threshold trends, and students requiring action"],
        ["Document processing analytics", "Medical certificate volume, outcomes, and validation turnaround"],
      ].map(([title, copy]) => `<article class="report-card"><span class="report-icon">▤</span><div style="flex:1"><h3>${title}</h3><p>${copy}</p><div class="report-meta"><span>Reference data · Today</span><button class="btn btn-secondary" data-action="export-report" data-report="${title}">Export CSV</button></div></div></article>`).join("")}
    </section>
  </div></main>`;
}
function settingsView() {
  const prefRow = (key, title, copy) => `<div class="toggle-row"><div class="toggle-copy"><strong>${title}</strong><span>${copy}</span></div><label class="switch"><input type="checkbox" name="${key}" ${state.preferences[key] ? "checked" : ""}><span class="switch-track"></span></label></div>`;
  return `<main class="surface-page"><div class="page-content">
    ${pageHeading("Settings", "Manage your preferences and system rules")}
    <section class="settings-grid">
      <form class="settings-card" id="profile-form"><p>Account</p><h2>Profile details</h2>
        <div class="field"><label for="profile-name">Display name</label><input id="profile-name" name="name" value="${escapeHtml(state.profile.name)}" required></div>
        ${demoMode ? "" : `<div class="field"><label for="profile-email">University email</label><input id="profile-email" value="${escapeHtml(state.profile.email)}" disabled></div>`}
        <div class="field"><label for="profile-role">Role</label><input id="profile-role" value="${escapeHtml(state.user?.role || "Administrator")}" disabled></div>
        <button class="btn btn-primary" type="submit">Save profile</button>
      </form>
      <form class="settings-card" id="password-form"><p>Security</p><h2>Change password</h2>
        <div class="field"><label for="current-password">Current password</label><input id="current-password" name="current_password" type="password" required autocomplete="current-password"></div>
        <div class="field"><label for="new-password">New password</label><input id="new-password" name="new_password" type="password" required minlength="8" autocomplete="new-password"><small>Use at least 8 characters.</small></div>
        <div class="field"><label for="confirm-password">Confirm new password</label><input id="confirm-password" name="confirm_password" type="password" required minlength="8" autocomplete="new-password"></div>
        <button class="btn btn-primary" type="submit">Change password</button>
      </form>
      <form class="settings-card" id="preferences-form"><p>Preferences</p><h2>Notifications & sync</h2><div class="toggle-list">
        ${prefRow("alerts", "In-app attendance alerts", "Get updates when students approach policy limits")}
        ${prefRow("email", "Email report summaries", "Receive a weekly attendance digest")}
        ${prefRow("sync", "Offline auto-sync", "Upload locally stored records when online")}
      </div><button class="btn btn-primary" type="submit">Save preferences</button></form>
      <section class="settings-card"><p>Session</p><h2>Sign out</h2><p>End your current session on this device.</p><button class="btn btn-secondary" type="button" data-action="signout">Log out</button></section>
    </section>
    <p class="note">${demoMode ? "Local preview settings apply for this browser session only and do not connect to Supabase." : "Preferences and password changes are saved to your Supabase account."}</p>
  </div></main>`;
}
function render() {
  if (!state.user) {
    app.innerHTML = loginView();
    return;
  }
  const isParent = state.user.role === "Parent / Guardian";
  const isStudent = state.user.role === "Student";
  if (isParent && !parentNavItems.some((item) => item.id === state.page)) state.page = "parent-dashboard";
  if (!isParent && state.page === "parent-dashboard") state.page = "dashboard";
  if (state.user.role === "Administrator" && state.page === "class-attendance") state.page = "dashboard";
  const limitedNavItems = isStudent ? studentNavItems
    : state.user.role === "Dean / Program Chair"
    ? deanNavItems
    : state.user.role === "Instructor" ? instructorNavItems
      : state.user.role === "University Clinic" ? clinicNavItems : null;
  if (limitedNavItems && !limitedNavItems.some((item) => item.id === state.page)) {
    state.page = roleLandingPage(state.user.role);
  }
  const views = {
    dashboard: isStudent ? studentDashboardView : state.user.role === "Instructor" ? instructorDashboardView : dashboardView,
    "parent-dashboard": parentDashboardView,
    "my-attendance": studentAttendanceView,
    users: usersView,
    "class-attendance": classAttendanceView,
    courses: coursesView,
    "student-records": studentRecordsView,
    alerts: isStudent ? studentAlertsView : alertsView,
    "absence-documents": absenceDocumentsView,
    "medical-certificates": medicalCertificatesView,
    "clinic-requests": clinicRequestsView,
    interventions: interventionsView,
    reports: analyticsView,
    analytics: analyticsView,
    settings: settingsView,
  };
  app.innerHTML = `<div class="app-shell">${sidebar()}<div class="main-area">${topbar()}${views[state.page]()}</div></div>${state.toast ? `<div class="toast" role="status">${escapeHtml(state.toast)}</div>` : ""}`;
}
let toastTimer;
function toast(message) {
  state.toast = message;
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { state.toast = ""; render(); }, 2600);
}
function go(page) {
  state.page = page;
  state.menuOpen = false;
  state.accountMenuOpen = false;
  state.search = "";
  render();
}
function downloadCsv(filename, rows) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
  toast(`${filename} downloaded`);
}
function openCertificateSubmitModal() {
  const options = demoMode
    ? state.courses.flatMap((course, courseIndex) => course.roster
      .map((student, studentIndex) => ({ value: `demo:${courseIndex}:${studentIndex}`, student, course }))
      .filter(({ student }) => ["Absent", "Late"].includes(student.status)))
    : state.courses.flatMap((course) => course.roster.flatMap((student) => student.records
      .filter((record) => ["Absent", "Late"].includes(record.status))
      .map((record) => ({ value: record.id, student, course, record }))));
  const optionMarkup = options.map(({ value, student, course, record }) => `<option value="${escapeHtml(value)}">${escapeHtml(student.name)} · ${escapeHtml(student.studentNumber)} · ${escapeHtml(course.code)} · ${escapeHtml(record?.attendance_date || student.status)}</option>`).join("");
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title">
    <div class="modal-header"><div><h2 id="certificate-modal-title">Submit medical certificate</h2><p>Choose an absent or late attendance record and attach the student's certificate.</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    ${options.length ? `<form id="medical-certificate-form">
      <div class="field"><label for="certificate-attendance">Student attendance record</label><select id="certificate-attendance" name="attendance" required>${optionMarkup}</select></div>
      <div class="field"><label for="certificate-file">Certificate file (PDF, JPG, or PNG; max 10 MB)</label><input id="certificate-file" name="file" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" required></div>
      <div class="field"><label for="certificate-note">Note to clinic</label><textarea id="certificate-note" name="note" rows="3" placeholder="Optional details for the clinic"></textarea></div>
      <div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Submit certificate</button></div>
    </form>` : `<div class="empty-state">No absent or late attendance records are available for a certificate. Record attendance first.</div>`}
  </section></div>`);
}
function openStudentCertificateModal(selectedIndex = -1) {
  const options = state.studentAttendance
    .map((record, index) => ({ record, index }))
    .filter(({ record }) => record.source === "course_attendance_id" && ["Absent", "Late"].includes(record.status));
  const optionMarkup = options.map(({ record, index }) => `<option value="${index}" ${index === selectedIndex ? "selected" : ""}>${escapeHtml(formatAttendanceDate(record.date))} · ${escapeHtml(record.course)} · ${escapeHtml(record.status)}</option>`).join("");
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="student-certificate-title">
    <div class="modal-header"><div><h2 id="student-certificate-title">Submit medical certificate appeal</h2><p>Dean review is followed by acknowledgement from the assigned instructor. Only course attendance has an assigned instructor.</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    ${options.length ? `<form id="student-certificate-form">
      <div class="field"><label for="student-certificate-attendance">Attendance record</label><select id="student-certificate-attendance" name="attendance_index" required>${optionMarkup}</select></div>
      <div class="field"><label for="student-certificate-clinic">External clinic name</label><input id="student-certificate-clinic" name="clinic_name" required maxlength="120" placeholder="Name of the clinic that issued the certificate"></div>
      <div class="field"><label for="student-certificate-file">Certificate file (PDF, JPG, or PNG; max 10 MB)</label><input id="student-certificate-file" name="file" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" required></div>
      <div class="field"><label for="student-certificate-note">Note</label><textarea id="student-certificate-note" name="note" rows="3" placeholder="Optional details for the Dean and instructor"></textarea></div>
      <div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Submit appeal</button></div>
    </form>` : `<div class="empty-state">There are no absent or late course-attendance records available to appeal. General attendance does not have a subject instructor for this workflow.</div>`}
  </section></div>`);
}
function openClinicEnquiryModal() {
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="clinic-enquiry-title">
    <div class="modal-header"><div><h2 id="clinic-enquiry-title">New clinic enquiry</h2><p>Send a private message to the University Clinic.</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    <form id="clinic-enquiry-form"><div class="field"><label for="clinic-enquiry-subject">Subject</label><input id="clinic-enquiry-subject" name="subject" required maxlength="120" placeholder="What do you need help with?"></div><div class="field"><label for="clinic-enquiry-message">Message</label><textarea id="clinic-enquiry-message" name="message" rows="5" required maxlength="2000" placeholder="Describe your question for the clinic"></textarea></div><div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Send enquiry</button></div></form>
  </section></div>`);
}
function openClinicRequestResponseModal(index) {
  const request = state.clinicRequests[index];
  if (!request) return;
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="clinic-response-title">
    <div class="modal-header"><div><h2 id="clinic-response-title">Respond to clinic enquiry</h2><p>${escapeHtml(request.subject)} · ${escapeHtml(request.students?.name || "Student")}</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    <form id="clinic-response-form" data-request-id="${escapeHtml(request.id)}"><div class="field"><label for="clinic-response-status">Status</label><select id="clinic-response-status" name="status"><option ${request.status === "In review" ? "selected" : ""}>In review</option><option ${request.status === "Resolved" ? "selected" : ""}>Resolved</option></select></div><div class="field"><label for="clinic-response-message">Response to student</label><textarea id="clinic-response-message" name="response" rows="4" maxlength="2000" placeholder="Write a response for the student">${escapeHtml(request.response || "")}</textarea></div><div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Save response</button></div></form>
  </section></div>`);
}
function openClinicQueryModal(index) {
  const certificate = state.medicalCertificates[index];
  if (!certificate) return;
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="query-modal-title">
    <div class="modal-header"><div><h2 id="query-modal-title">Forward clinic query</h2><p>Send a clarification request to the instructor who submitted this certificate.</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    <form id="clinic-query-form"><input type="hidden" name="certificate_id" value="${escapeHtml(certificate.id)}"><div class="field"><label for="clinic-query-message">Query</label><textarea id="clinic-query-message" name="message" rows="4" required placeholder="What information needs clarification?">${escapeHtml(certificate.clinicQuery || "")}</textarea></div><div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Forward query</button></div></form>
  </section></div>`);
}
function openInterventionModal(index) {
  const item = state.interventionItems[index];
  if (!item) return;
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="intervention-modal-title">
    <div class="modal-header"><div><h2 id="intervention-modal-title">Add intervention</h2><p>${escapeHtml(item.studentName)} · ${escapeHtml(item.courseCode)} · ${escapeHtml(item.status)} on ${escapeHtml(item.date)}</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    <form id="intervention-form"><input type="hidden" name="attendance_id" value="${escapeHtml(item.id)}"><div class="field"><label for="intervention-note">Follow-up / intervention</label><textarea id="intervention-note" name="note" rows="4" required placeholder="Describe the planned student support or follow-up"></textarea></div><div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Save intervention</button></div></form>
  </section></div>`);
}
async function downloadCertificate(index) {
  return downloadCertificateRecord(state.medicalCertificates[index]);
}
async function downloadClinicDeliverable(index) {
  const delivery = state.clinicRequests[index]?.clinic_deliverables?.[0];
  if (!delivery) return;
  if (demoMode) {
    if (!delivery.file) {
      toast("Preview certificates do not contain downloadable files.");
      return;
    }
    const url = URL.createObjectURL(delivery.file);
    const link = document.createElement("a");
    link.href = url;
    link.download = delivery.original_filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  try {
    const { data, error } = await supabaseClient.storage
      .from("medical-certificates")
      .download(delivery.storage_path);
    if (error) throw error;
    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    link.download = delivery.original_filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    toast(error.message);
  }
}
async function downloadCertificateRecord(certificate) {
  if (!certificate) return;
  if (demoMode) {
    if (!certificate.file) {
      toast("Preview certificates do not contain downloadable files.");
      return;
    }
    const url = URL.createObjectURL(certificate.file);
    const link = document.createElement("a");
    link.href = url;
    link.download = certificate.originalFilename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  try {
    const { data, error } = await supabaseClient.storage
      .from("medical-certificates")
      .download(certificate.storagePath);
    if (error) throw error;
    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    link.download = certificate.originalFilename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    toast(error.message);
  }
}
async function openClinicAttendanceHistory(index) {
  const certificate = state.medicalCertificates[index];
  if (!certificate) return;
  try {
    let rows;
    if (demoMode) {
      rows = [
        { id: "demo-history-1", course_attendance_id: certificate.courseAttendanceId, attendance_date: "2026-11-28", status: "Absent", course: certificate.courseCode },
        { id: "demo-history-2", course_attendance_id: "", attendance_date: "2026-11-27", status: "Present", course: certificate.courseCode },
        { id: "demo-history-3", course_attendance_id: "", attendance_date: "2026-11-26", status: "Late", course: certificate.courseCode },
        { id: "demo-history-4", course_attendance_id: "", attendance_date: "2026-11-25", status: "Excused", course: certificate.courseCode },
      ];
    } else {
      const [classRows, generalRows] = await Promise.all([
        supabaseClient.from("course_attendance")
          .select("id, attendance_date, status, check_in, courses(course_code, title, schedule)")
          .eq("student_id", certificate.studentId)
          .order("attendance_date", { ascending: false }),
        supabaseClient.from("attendance_records")
          .select("id, attendance_date, status, check_in")
          .eq("student_id", certificate.studentId)
          .order("attendance_date", { ascending: false }),
      ]);
      rows = [
        ...requireSupabase(classRows).map((record) => ({
          id: record.id,
          course_attendance_id: record.id,
          attendance_date: record.attendance_date,
          status: record.status,
          course: record.courses?.course_code || "Class",
          schedule: record.courses?.schedule || record.check_in || "",
        })),
        ...requireSupabase(generalRows).map((record) => ({
          id: record.id,
          attendance_record_id: record.id,
          attendance_date: record.attendance_date,
          status: record.status,
          course: "General attendance",
          schedule: record.check_in || "",
        })),
      ].sort((a, b) => b.attendance_date.localeCompare(a.attendance_date));
    }
    const certificateByAttendance = new Map(state.medicalCertificates.map((item) => [item.courseAttendanceId, item]));
    const statuses = rows.map((row) => {
      const relatedCertificate = certificateByAttendance.get(row.course_attendance_id);
      const appealStatus = relatedCertificate
        ? relatedCertificate.status === "Validated"
          ? "Acknowledged"
          : relatedCertificate.status === "Returned"
            ? "Returned"
            : "Pending review"
        : row.status === "Excused" ? "Acknowledged" : "—";
      return { ...row, appealStatus, certificateIndex: relatedCertificate ? state.medicalCertificates.indexOf(relatedCertificate) : -1 };
    });
    const unexcused = statuses.filter((row) => row.status === "Absent" && row.appealStatus !== "Acknowledged").length;
    const excused = statuses.filter((row) => row.status === "Excused" || (row.status === "Absent" && row.appealStatus === "Acknowledged")).length;
    app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal history-modal" role="dialog" aria-modal="true" aria-labelledby="history-modal-title">
      <div class="modal-header"><div><h2 id="history-modal-title">Attendance history</h2><p>${escapeHtml(certificate.studentName)} · ${escapeHtml(certificate.studentNumber)}</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
      <section class="kpi-grid" aria-label="Attendance history totals"><article class="kpi-card"><div class="kpi-copy"><p>Recorded sessions</p><strong>${statuses.length}</strong></div></article><article class="kpi-card"><div class="kpi-copy"><p>Unexcused absences</p><strong>${unexcused}</strong></div></article><article class="kpi-card"><div class="kpi-copy"><p>Excused absences</p><strong>${excused}</strong></div></article></section>
      <div class="table-wrap history-table"><table><thead><tr><th>Date</th><th>Course</th><th>Class time</th><th>Status</th><th>Appeal status</th><th>Action</th></tr></thead><tbody>
      ${statuses.map((row) => `<tr><td>${escapeHtml(formatAttendanceDate(row.attendance_date))}</td><td>${escapeHtml(row.course)}</td><td>${escapeHtml(row.schedule || "—")}</td><td>${escapeHtml(row.status)}</td><td>${escapeHtml(row.appealStatus)}</td><td>${row.certificateIndex >= 0 ? `<button class="text-button" data-action="download-certificate" data-index="${row.certificateIndex}">View certificate</button>` : "—"}</td></tr>`).join("") || `<tr><td colspan="6"><div class="empty-state">No attendance records were found.</div></td></tr>`}
      </tbody></table></div>
      <div class="modal-actions"><button class="btn btn-secondary" data-action="dismiss-modal">Close</button></div>
    </section></div>`);
  } catch (error) {
    toast(error.message);
  }
}
function openUserModal() {
  const content = `<form id="add-user-form">
    ${demoMode ? "" : `<div class="field"><label for="new-user-mode">Account action</label><select id="new-user-mode" name="mode"><option value="create">Create a new login</option><option value="assign">Assign a role to an existing login</option></select></div>`}
    <div class="field"><label for="new-user-name">Name</label><input id="new-user-name" name="name" required placeholder="Full name"></div>
    <div class="field"><label for="new-user-email">Email</label><input id="new-user-email" name="email" type="email" required placeholder="name@school.edu"></div>
    <div class="field"><label for="new-user-username">Username</label><input id="new-user-username" name="username" required pattern="[A-Za-z0-9._\\x2D]{3,30}" title="Use 3–30 letters, numbers, dots, underscores, or hyphens." placeholder="username"></div>
    <div class="field"><label for="new-user-id-number">ID number</label><input id="new-user-id-number" name="id_number" placeholder="Optional ID number"></div>
    <div class="field"><label for="new-user-role">Role</label><select id="new-user-role" name="role" required><option value="" selected disabled>Select a role</option>${supportedRoles.map((role) => `<option value="${escapeHtml(role)}">${escapeHtml(role)}</option>`).join("")}</select></div>
    <div id="temporary-password-fields">
      <div class="field"><label for="new-user-password">Temporary password</label><input id="new-user-password" name="temporary_password" type="password" minlength="8" autocomplete="new-password" ${demoMode ? "required" : ""}></div>
      <div class="field"><label for="confirm-temporary-password">Confirm temporary password</label><input id="confirm-temporary-password" name="confirm_temporary_password" type="password" minlength="8" autocomplete="new-password" ${demoMode ? "required" : ""}><small>Use at least 8 characters. The account owner can change it in Settings.</small></div>
    </div>
    ${demoMode ? "" : `<p class="note" id="account-action-note">The account is created in Supabase Auth and assigned the selected role. Share the temporary password with its owner privately.</p>`}
    <div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary" id="account-submit-button">Create account</button></div>
  </form>`;
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-header"><div><h2 id="modal-title">Create account</h2><p>${demoMode ? "Add a role account for this local preview." : "Create a login with a temporary password or assign a role to an existing login."}</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    ${content}
  </section></div>`);
}
function openAccountDetailsModal(user) {
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="account-details-title">
    <div class="modal-header"><div><h2 id="account-details-title">Edit account details</h2><p>${escapeHtml(user.name)} · ${escapeHtml(user.role)}</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    <form id="account-details-form" data-user-id="${escapeHtml(user.id)}">
      <div class="field"><label for="account-username">Username</label><input id="account-username" name="username" required pattern="[A-Za-z0-9._\\x2D]{3,30}" title="Use 3–30 letters, numbers, dots, underscores, or hyphens." value="${escapeHtml(user.username || "")}"></div>
      <div class="field"><label for="account-id-number">ID number</label><input id="account-id-number" name="id_number" value="${escapeHtml(user.idNumber || "")}" placeholder="Optional ID number"></div>
      <p class="note">Sign-in continues to use the account email or configured role alias.</p>
      <div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">Save details</button></div>
    </form>
  </section></div>`);
}
function openCourseModal(course = null) {
  const isEditing = Boolean(course);
  if (!["Administrator", "Dean / Program Chair"].includes(state.user?.role)) return;
  app.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
    <div class="modal-header"><div><h2 id="course-modal-title">${isEditing ? "Edit course schedule" : "Add course schedule"}</h2><p>${isEditing ? "Update the section, class time, or room." : "Schedule a section, assign its instructor, and enroll students."}</p></div><button class="close-button" data-action="dismiss-modal" aria-label="Close dialog">×</button></div>
    <form id="add-course-form" ${isEditing ? `data-course-id="${escapeHtml(course.id || "")}" data-course-index="${state.courses.indexOf(course)}"` : ""}>
      <div class="field"><label for="course-code">Course code</label><input id="course-code" name="code" required placeholder="IS 310" value="${escapeHtml(course?.code || "")}"></div>
      <div class="field"><label for="course-title">Course name</label><input id="course-title" name="title" required placeholder="Course title" value="${escapeHtml(course?.title || "")}"></div>
      <div class="field"><label for="course-schedule">Schedule</label><input id="course-schedule" name="schedule" required placeholder="MW · 10:00–11:30 AM" value="${escapeHtml(course?.schedule || "")}"></div>
      <div class="field"><label for="course-room">Room</label><input id="course-room" name="room" required placeholder="Room 204" value="${escapeHtml(course?.room || "")}"></div>
      <div class="field"><label for="course-section">Section</label><input id="course-section" name="section" required placeholder="Section A" value="${escapeHtml(course?.section || "")}"></div>
      ${isEditing && course.instructorId
        ? `<p class="note">Assigned teacher: ${escapeHtml(course.instructorName || "Instructor")}. This edit keeps the existing teacher and roster.</p>`
        : `<div class="field"><label for="course-instructor">Assigned teacher</label><select id="course-instructor" name="instructor_id" required><option value="">Select a teacher</option>${state.availableInstructors.map((instructor) => `<option value="${escapeHtml(instructor.id)}">${escapeHtml(instructor.name)}</option>`).join("")}</select></div>`}
      ${demoMode ? "" : `<div class="field"><label for="course-students">Enrolled students</label><select id="course-students" name="student_ids" multiple size="5">${state.availableStudents.map((student) => `<option value="${escapeHtml(student.id)}" ${course?.roster?.some((enrolled) => enrolled.id === student.id) ? "selected" : ""}>${escapeHtml(student.name)} · ${escapeHtml(student.student_number)}</option>`).join("")}</select><small>${isEditing ? "Selected students will make up this section's class roster." : "Select students for this section. You can update the roster later."}</small></div>`}
      <div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="dismiss-modal">Cancel</button><button type="submit" class="btn btn-primary">${isEditing ? "Save schedule & roster" : "Create schedule"}</button></div>
    </form>
  </section></div>`);
}
app.addEventListener("click", async (event) => {
  const button = event.target.closest("button,[data-action='close-menu'],.modal-backdrop");
  if (!button) return;
  if (button.dataset.page) { go(button.dataset.page); return; }
  const action = button.dataset.action;
  if (action === "toggle-menu") { state.menuOpen = !state.menuOpen; render(); }
  if (action === "close-menu") { state.menuOpen = false; state.accountMenuOpen = false; render(); }
  if (action === "toggle-account-menu") { state.accountMenuOpen = !state.accountMenuOpen; render(); }
  if (action === "signout") {
    if (!demoMode) {
      try {
        requireSupabase(await supabaseClient.auth.signOut());
      } catch (error) {
        toast(error.message);
        return;
      }
    }
    state.user = null;
    state.users = [];
    state.children = [];
    state.profile = { name: "", email: "" };
    state.preferences = { alerts: true, email: true, sync: true };
    state.accountMenuOpen = false;
    render();
  }
  if (action === "toggle-password") {
    const password = document.querySelector("#login-password");
    if (password) { password.type = password.type === "password" ? "text" : "password"; button.textContent = password.type === "password" ? "Show" : "Hide"; }
  }
  if (action === "add-user") openUserModal();
  if (action === "edit-account") {
    const user = state.users[Number(button.dataset.index)];
    if (user) openAccountDetailsModal(user);
  }
  if (action === "add-course" && ["Administrator", "Dean / Program Chair"].includes(state.user.role)) openCourseModal();
  if (action === "edit-course" && ["Administrator", "Dean / Program Chair"].includes(state.user.role)) {
    const course = state.courses[Number(button.dataset.index)];
    if (course) openCourseModal(course);
  }
  if (action === "open-certificate-submit") openCertificateSubmitModal();
  if (action === "open-student-certificate") {
    if (state.studentRecord) openStudentCertificateModal();
    else toast("Ask an administrator to link your student ID before submitting a certificate.");
  }
  if (action === "appeal-attendance") {
    if (state.studentRecord) openStudentCertificateModal(Number(button.dataset.index));
    else toast("Ask an administrator to link your student ID before submitting an appeal.");
  }
  if (action === "open-clinic-enquiry") {
    if (state.studentRecord) openClinicEnquiryModal();
    else toast("Ask an administrator to link your student ID before contacting the clinic.");
  }
  if (action === "forward-certificate") openClinicQueryModal(Number(button.dataset.index));
  if (action === "respond-clinic-request") openClinicRequestResponseModal(Number(button.dataset.index));
  if (action === "view-attendance-history") await openClinicAttendanceHistory(Number(button.dataset.index));
  if (action === "download-certificate") await downloadCertificate(Number(button.dataset.index));
  if (action === "download-clinic-deliverable") await downloadClinicDeliverable(Number(button.dataset.index));
  if (action === "download-medical-appeal") await downloadCertificateRecord(state.studentAppeals[Number(button.dataset.index)]);
  if (action === "refresh-workflow") {
    if (demoMode) {
      render();
      toast("Preview alerts and notifications refreshed.");
      return;
    }
    try {
      if (state.user.role === "Parent / Guardian") {
        await loadRoleData();
      } else {
        if (state.user.role === "Student") await loadStudentData();
        if (["Administrator", "Dean / Program Chair", "Instructor", "University Clinic"].includes(state.user.role)) {
          await loadInstructorData();
        }
        if (state.user.role === "University Clinic") await loadClinicData();
        await loadWorkflowData();
      }
      render();
      toast("Alerts and notifications refreshed.");
    } catch (error) {
      toast(error.message);
    }
  }
  if (action === "mark-notification-read") {
    const notification = state.notifications[Number(button.dataset.index)];
    if (!notification || notification.read_at) return;
    if (demoMode) {
      notification.read_at = new Date().toISOString();
      render();
      return;
    }
    try {
      const updated = requireSupabase(await supabaseClient.from("notifications")
        .update({ read_at: new Date().toISOString() })
        .eq("id", notification.id)
        .eq("recipient_user_id", state.user.id)
        .select("id")
        .maybeSingle());
      if (!updated) throw new Error("This notification could not be marked as read.");
      notification.read_at = new Date().toISOString();
      render();
    } catch (error) {
      toast(error.message);
    }
  }
  if (action === "acknowledge-dean-alert") {
    const alert = state.deanAttendanceAlerts[Number(button.dataset.index)];
    if (!alert || alert.acknowledgement_id) return;
    if (demoMode) {
      alert.acknowledgement_id = `demo-ack-${Date.now()}`;
      alert.acknowledged_at = new Date().toISOString();
      render();
      toast("Alert acknowledged; linked parents would be notified.");
      return;
    }
    try {
      requireSupabase(await supabaseClient.from("dean_attendance_acknowledgements").insert({
        course_attendance_id: alert.course_attendance_id,
        dean_user_id: state.user.id,
        absence_streak: alert.absence_streak,
      }));
      await loadWorkflowData();
      render();
      toast("Alert acknowledged. Linked parents were notified.");
    } catch (error) {
      if (error.code === "23505") toast("This absence alert has already been acknowledged.");
      else toast(error.message);
    }
  }
  if (action === "send-dropout-slip") {
    const alert = state.deanAttendanceAlerts[Number(button.dataset.index)];
    if (!alert || !alert.acknowledgement_id || alert.absence_streak !== 3 || alert.dropout_slip_sent_at) return;
    if (demoMode) {
      alert.dropout_slip_sent_at = new Date().toISOString();
      render();
      toast("Dropout-risk slip sent to the instructor for this preview session.");
      return;
    }
    try {
      const sent = requireSupabase(await supabaseClient.rpc("send_dropout_slip", {
        target_acknowledgement_id: alert.acknowledgement_id,
      }));
      if (!sent) {
        await loadWorkflowData();
        render();
        toast("This dropout-risk slip was already sent.");
        return;
      }
      await loadWorkflowData();
      render();
      toast("Dropout-risk slip sent to the instructor.");
    } catch (error) {
      toast(error.message);
    }
  }
  if (action === "acknowledge-medical-appeal") {
    const appeal = state.studentAppeals[Number(button.dataset.index)];
    if (!appeal || appeal.status !== "Pending Dean Review") return;
    if (demoMode) {
      appeal.status = "Pending Instructor Acknowledgment";
      state.studentAppeals = [];
      render();
      toast("Dean acknowledgement sent to the instructor for this preview session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient.rpc("acknowledge_medical_appeal", {
        target_certificate_id: appeal.id,
      }));
      await loadWorkflowData();
      render();
      toast("Medical appeal acknowledged. The instructor has been notified.");
    } catch (error) {
      toast(error.message);
    }
  }
  if (action === "acknowledge-instructor-appeal") {
    const appeal = state.studentAppeals[Number(button.dataset.index)];
    if (!appeal || appeal.status !== "Pending Instructor Acknowledgment") return;
    if (demoMode) {
      appeal.status = "Excused";
      state.studentAppeals = [];
      render();
      toast("Instructor acknowledgement saved and attendance marked Excused for this preview.");
      return;
    }
    try {
      const updated = requireSupabase(await supabaseClient.from("medical_certificates")
        .update({
          status: "Excused",
          instructor_acknowledged_by: state.user.id,
          instructor_acknowledged_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", appeal.id)
        .eq("status", "Pending Instructor Acknowledgment")
        .select("id")
        .maybeSingle());
      if (!updated) throw new Error("This appeal is no longer awaiting instructor acknowledgement.");
      await loadInstructorData();
      await loadWorkflowData();
      render();
      toast("Instructor acknowledgement saved and attendance marked Excused.");
    } catch (error) {
      toast(error.message);
    }
  }
  if (action === "validate-certificate" || action === "return-certificate") {
    const certificate = state.medicalCertificates[Number(button.dataset.index)];
    if (!certificate) return;
    const status = action === "validate-certificate" ? "Validated" : "Returned";
    if (demoMode) {
      certificate.status = status;
      render();
      toast(`Certificate ${status.toLowerCase()}.`);
      return;
    }
    try {
      requireSupabase(await supabaseClient
        .from("medical_certificates")
        .update({ status, validated_by: status === "Validated" ? state.user.id : null, updated_at: new Date().toISOString() })
        .eq("id", certificate.id));
      certificate.status = status;
      render();
      toast(`Certificate ${status.toLowerCase()}.`);
    } catch (error) {
      toast(error.message);
    }
  }
  if (action === "acknowledge-parent") {
    const child = state.children[Number(button.dataset.childIndex)];
    const record = child?.recent[Number(button.dataset.recordIndex)];
    if (!child || !record) return;
    if (record.acknowledged) {
      toast("This attendance has already been acknowledged.");
      return;
    }
    if (demoMode) {
      record.acknowledged = true;
      state.parentAcknowledgements.push(record.id);
      state.interventionItems.forEach((item) => {
        if (item.id === record.id) item.parentAcknowledged = true;
      });
      render();
      toast("Attendance acknowledgement saved for this preview session.");
      return;
    }
    try {
      const acknowledgement = {
        parent_user_id: state.user.id,
        student_id: child.id,
        attendance_record_id: record.source === "attendance_record_id" ? record.id : null,
        course_attendance_id: record.source === "course_attendance_id" ? record.id : null,
      };
      requireSupabase(await supabaseClient.from("parent_acknowledgements").insert(acknowledgement));
      record.acknowledged = true;
      render();
      toast("Attendance acknowledgement saved.");
    } catch (error) {
      if (error.code === "23505") {
        record.acknowledged = true;
        render();
        toast("This attendance has already been acknowledged.");
      } else {
        toast(error.message);
      }
    }
  }
  if (action === "acknowledge-student-alert") {
    const record = state.studentAttendance[Number(button.dataset.index)];
    if (!record || record.acknowledged || !state.studentRecord) return;
    if (demoMode) {
      record.acknowledged = true;
      render();
      toast("Alert acknowledged for this preview session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient.from("student_alert_acknowledgements").insert({
        student_id: state.studentRecord.id,
        attendance_record_id: record.source === "attendance_record_id" ? record.id : null,
        course_attendance_id: record.source === "course_attendance_id" ? record.id : null,
      }));
      record.acknowledged = true;
      render();
      toast("Attendance alert acknowledged.");
    } catch (error) {
      if (error.code === "23505") {
        record.acknowledged = true;
        render();
        toast("This alert has already been acknowledged.");
      } else {
        toast(error.message);
      }
    }
  }
  if (action === "add-intervention") openInterventionModal(Number(button.dataset.index));
  if (action === "open-course-attendance") {
    if (state.user.role !== "Instructor") return;
    state.activeCourseIndex = Number(button.dataset.index) || 0;
    state.attendanceRoster = activeAttendanceRoster();
    go("class-attendance");
  }
  if (action === "mark-attendance") {
    const course = state.courses[state.activeCourseIndex] || state.courses[0];
    if (course?.recordedToday) {
      toast("Attendance has already been recorded for this course today.");
      return;
    }
    const roster = activeAttendanceRoster();
    const student = roster[Number(button.dataset.index)];
    if (student) {
      student.status = button.dataset.status;
      render();
    }
  }
  if (action === "record-attendance") {
    const course = state.courses[state.activeCourseIndex] || state.courses[0];
    const roster = activeAttendanceRoster();
    if (course?.recordedToday) {
      toast("Attendance has already been recorded for this course today.");
      return;
    }
    if (!course || !roster.length) {
      toast("There are no enrolled students to record.");
      return;
    }
    if (roster.some((student) => !["Present", "Absent", "Late"].includes(student.status))) {
      toast("Mark every student's attendance before saving.");
      return;
    }
    if (demoMode) {
      course.recordedToday = true;
      render();
      toast("Attendance recorded for this preview session.");
      return;
    }
    try {
      const attendanceDate = localDateString();
      const existing = requireSupabase(await supabaseClient
        .from("course_attendance")
        .select("id")
        .eq("course_id", course.id)
        .eq("attendance_date", attendanceDate)
        .limit(1));
      if (existing.length) {
        course.recordedToday = true;
        render();
        toast("Attendance has already been recorded for this course today.");
        return;
      }
      const checkIn = new Date().toTimeString().slice(0, 8);
      const rows = roster.map((student) => ({
        course_id: course.id,
        student_id: student.id,
        attendance_date: attendanceDate,
        status: student.status,
        check_in: ["Present", "Late"].includes(student.status) ? checkIn : null,
      }));
      requireSupabase(await supabaseClient
        .from("course_attendance")
        .insert(rows));
      await loadInstructorData();
      render();
      toast("Class attendance saved to Supabase.");
    } catch (error) {
      if (error.code === "23505") {
        course.recordedToday = true;
        render();
        toast("Attendance has already been recorded for this course today.");
      } else {
        toast(error.message);
      }
    }
  }
  if (action === "export-attendance") downloadCsv("class-attendance.csv", [["Student", "Student ID", "Status"], ...state.attendanceRoster.map((student) => [student.name, student.id, student.status])]);
  if (action === "export-student-attendance") downloadCsv("my-attendance.csv", [
    ["Date", "Course", "Check-in", "Status"],
    ...state.studentAttendance.map((record) => [record.date, record.course, record.checkIn, record.status]),
  ]);
  if (action === "instructor-item") toast(`${button.dataset.list} item opened for review.`);
  if (action === "dismiss-modal" && (event.target === button || button.classList.contains("close-button"))) button.closest(".modal-backdrop")?.remove();
  if (action === "toggle-user") {
    const user = state.users[Number(button.dataset.index)];
    if (user) {
      const status = user.status === "Active" ? "Suspended" : "Active";
      if (demoMode) {
        user.status = status;
        render();
        toast(`${user.name} is now ${user.status.toLowerCase()} for this session.`);
        return;
      }
      try {
        requireSupabase(await supabaseClient
          .from("profiles")
          .update({ status })
          .eq("id", user.id));
        user.status = status;
        render();
        toast(`${user.name} is now ${user.status.toLowerCase()}.`);
      } catch (error) {
        toast(error.message);
      }
    }
  }
  if (action === "export-users") downloadCsv("attendance-user-accounts.csv", demoMode
    ? [["Name", "Username", "ID number", "Role", "Status"], ...state.users.map((user) => [user.name, user.username, user.idNumber, user.role, user.status])]
    : [["Name", "Username", "ID number", "Email", "Role", "Status"], ...state.users.map((user) => [user.name, user.username, user.idNumber, user.email, user.role, user.status])]);
  if (action === "export-dashboard" || action === "export-analytics") downloadCsv("attendance-summary.csv", [["Metric", "Value"], ["Active accounts", "1462"], ["Reports generated", "28"], ["Attendance today", "91.8%"], ["System alerts", "3"]]);
  if (action === "export-report") downloadCsv(`${button.dataset.report.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`, [["Report", button.dataset.report], ["Period", state.period], ["Note", "Reference data"]]);
});
app.addEventListener("change", (event) => {
  if (event.target.id !== "clinic-delivery-file") return;
  const fileName = event.target.files?.[0]?.name;
  const label = document.querySelector("#clinic-delivery-file-name");
  if (label) label.textContent = fileName || "Attach signed certificate PDF";
});
app.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "clinic-certificate-delivery-form") {
    const data = new FormData(form);
    const request = state.clinicRequests.find((item) => item.id === data.get("request_id"));
    const file = data.get("certificate");
    const note = String(data.get("note") || "").trim();
    const isPdf = file instanceof File
      && /\.pdf$/i.test(file.name)
      && (!file.type || file.type === "application/pdf");
    const hasPdfSignature = isPdf && await file.slice(0, 5).text() === "%PDF-";
    if (!request || request.status === "Resolved" || (request.clinic_deliverables || []).length) {
      toast("Choose a request that is still awaiting a certificate.");
      return;
    }
    if (!hasPdfSignature || file.size === 0 || file.size > 10 * 1024 * 1024) {
      toast("Choose a non-empty signed PDF no larger than 10 MB.");
      return;
    }
    if (note.length > 500) {
      toast("The message to the student must be 500 characters or fewer.");
      return;
    }
    if (demoMode) {
      const delivery = {
        id: `demo-clinic-delivery-${Date.now()}`,
        storage_path: "",
        original_filename: file.name,
        note,
        created_at: new Date().toISOString(),
        file,
      };
      request.clinic_deliverables = [delivery];
      request.status = "Resolved";
      request.response = `Certificate delivered: ${file.name}`;
      request.updated_at = delivery.created_at;
      render();
      toast("Certificate delivered in this preview session only.");
      return;
    }
    const safeFilename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `${state.user.id}/clinic-deliveries/${request.id}/${crypto.randomUUID()}-${safeFilename}`;
    try {
      const { error: uploadError } = await supabaseClient.storage
        .from("medical-certificates")
        .upload(storagePath, file, { contentType: "application/pdf", upsert: false });
      if (uploadError) throw uploadError;
      const { error: deliveryError } = await supabaseClient.rpc("deliver_clinic_certificate", {
        p_request_id: request.id,
        p_storage_path: storagePath,
        p_original_filename: file.name,
        p_note: note,
      });
      if (deliveryError) {
        const { error: cleanupError } = await supabaseClient.storage
          .from("medical-certificates")
          .remove([storagePath]);
        if (cleanupError) {
          throw new Error(`${deliveryError.message} The uploaded file could not be removed: ${cleanupError.message}`);
        }
        throw deliveryError;
      }
      await loadClinicData();
      render();
      toast("Signed certificate delivered to the student.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "student-certificate-form") {
    const data = new FormData(form);
    const file = data.get("file");
    const acceptedTypes = ["application/pdf", "image/jpeg", "image/png"];
    if (!(file instanceof File) || !acceptedTypes.includes(file.type) || file.size > 10 * 1024 * 1024) {
      toast("Choose a PDF, JPG, or PNG certificate no larger than 10 MB.");
      return;
    }
    const record = state.studentAttendance[Number(data.get("attendance_index"))];
    if (!record || !["Absent", "Late"].includes(record.status) || !state.studentRecord) {
      toast("Choose an available absent or late record.");
      return;
    }
    const note = String(data.get("note") || "").trim();
    const clinicName = String(data.get("clinic_name") || "").trim();
    if (!clinicName || clinicName.length > 120) {
      toast("Enter the external clinic name (up to 120 characters).");
      return;
    }
    if (record.source !== "course_attendance_id" || !record.course_id || !record.instructor_id) {
      toast("Only course attendance with an assigned instructor can be submitted for this review flow.");
      return;
    }
    if (demoMode) {
      state.medicalCertificates.unshift({
        id: `demo-student-certificate-${Date.now()}`,
        attendance_record_id: null,
        course_attendance_id: record.id,
        studentId: state.studentRecord.id,
        studentName: state.studentRecord.name,
        studentNumber: state.studentRecord.student_number,
        courseId: record.course_id,
        instructorId: record.instructor_id,
        clinicName,
        originalFilename: file.name,
        note,
        status: "Pending Dean Review",
        clinic_query: "",
        createdAt: new Date().toISOString(),
        file,
      });
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Appeal submitted to the Dean for this preview session.");
      return;
    }
    const safeFilename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `${state.user.id}/student-appeals/${crypto.randomUUID()}-${safeFilename}`;
    try {
      const { error: uploadError } = await supabaseClient.storage
        .from("medical-certificates")
        .upload(storagePath, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;
      const payload = {
        attendance_record_id: null,
        course_attendance_id: record.id,
        student_id: state.studentRecord.id,
        course_id: record.course_id,
        submitted_by: state.user.id,
        instructor_id: record.instructor_id,
        clinic_name: clinicName,
        storage_path: storagePath,
        original_filename: file.name,
        note,
        status: "Pending Dean Review",
      };
      const { error: insertError } = await supabaseClient.from("medical_certificates").insert(payload);
      if (insertError) {
        const { error: cleanupError } = await supabaseClient.storage.from("medical-certificates").remove([storagePath]);
        if (cleanupError) throw new Error(`${insertError.message} The uploaded file could not be removed: ${cleanupError.message}`);
        throw new Error(insertError.message);
      }
      document.querySelector(".modal-backdrop")?.remove();
      await loadStudentData();
      render();
      toast("Medical appeal submitted to the Dean for review.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "clinic-enquiry-form") {
    const data = new FormData(form);
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!subject || !message || !state.studentRecord) {
      toast("Enter a subject and message and make sure your student account is linked.");
      return;
    }
    if (demoMode) {
      state.clinicRequests.unshift({
        id: `demo-clinic-request-${Date.now()}`,
        student_id: state.studentRecord.id,
        subject,
        message,
        status: "New",
        response: "",
        created_at: new Date().toISOString(),
        students: { name: state.studentRecord.name, student_number: state.studentRecord.student_number },
      });
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Clinic enquiry sent for this preview session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient.from("clinic_requests").insert({
        student_id: state.studentRecord.id,
        subject,
        message,
      }));
      document.querySelector(".modal-backdrop")?.remove();
      await loadStudentData();
      render();
      toast("Clinic enquiry sent.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "clinic-response-form") {
    const request = state.clinicRequests.find((item) => item.id === form.dataset.requestId);
    const data = new FormData(form);
    const status = String(data.get("status"));
    const response = String(data.get("response") || "").trim();
    if (!request || !["In review", "Resolved"].includes(status)) {
      toast("This clinic enquiry is no longer available.");
      return;
    }
    if (demoMode) {
      request.status = status;
      request.response = response;
      request.updated_at = new Date().toISOString();
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Clinic response saved for this preview session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient.from("clinic_requests")
        .update({ status, response, updated_at: new Date().toISOString() })
        .eq("id", request.id));
      request.status = status;
      request.response = response;
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Clinic response saved.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "medical-certificate-form") {
    const data = new FormData(form);
    const file = data.get("file");
    const acceptedTypes = ["application/pdf", "image/jpeg", "image/png"];
    if (!(file instanceof File) || !acceptedTypes.includes(file.type) || file.size > 10 * 1024 * 1024) {
      toast("Choose a PDF, JPG, or PNG certificate no larger than 10 MB.");
      return;
    }
    const attendanceKey = String(data.get("attendance"));
    const note = String(data.get("note") || "").trim();
    if (demoMode) {
      const [, courseIndexText, studentIndexText] = attendanceKey.split(":");
      const course = state.courses[Number(courseIndexText)];
      const student = course?.roster[Number(studentIndexText)];
      if (!course || !student) {
        toast("Select an available student attendance record.");
        return;
      }
      state.medicalCertificates.unshift({
        id: `demo-certificate-${Date.now()}`,
        courseAttendanceId: `demo-${course.code}-${student.id}`,
        studentId: student.id,
        courseId: course.id,
        studentName: student.name,
        studentNumber: student.studentNumber || student.id,
        courseCode: course.code,
        courseTitle: course.title,
        instructorName: currentDisplayName(),
        originalFilename: file.name,
        note,
        status: "Pending",
        clinicQuery: "",
        createdAt: new Date().toISOString(),
        file,
      });
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Certificate submitted for clinic review in this preview session.");
      return;
    }
    const attendanceRecord = state.courses
      .flatMap((course) => course.roster.flatMap((student) => student.records.map((record) => ({ course, student, record }))))
      .find((item) => item.record.id === attendanceKey);
    if (!attendanceRecord) {
      toast("The selected attendance record is no longer available. Reload and try again.");
      return;
    }
    const safeFilename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `${state.user.id}/${attendanceRecord.course.id}/${crypto.randomUUID()}-${safeFilename}`;
    try {
      const { error: uploadError } = await supabaseClient.storage
        .from("medical-certificates")
        .upload(storagePath, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;
      const { data: created, error: insertError } = await supabaseClient
        .from("medical_certificates")
        .insert({
          course_attendance_id: attendanceRecord.record.id,
          student_id: attendanceRecord.student.id,
          course_id: attendanceRecord.course.id,
          instructor_id: state.user.id,
          storage_path: storagePath,
          original_filename: file.name,
          note,
        })
        .select("id")
        .single();
      if (insertError) {
        const { error: cleanupError } = await supabaseClient.storage.from("medical-certificates").remove([storagePath]);
        if (cleanupError) throw new Error(`${insertError.message} The uploaded file could not be removed: ${cleanupError.message}`);
        throw new Error(insertError.message);
      }
      document.querySelector(".modal-backdrop")?.remove();
      await loadInstructorData();
      render();
      toast(`Certificate submitted (${created.id.slice(0, 8)}).`);
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "clinic-query-form") {
    const data = new FormData(form);
    const certificate = state.medicalCertificates.find((item) => item.id === data.get("certificate_id"));
    const message = String(data.get("message")).trim();
    if (!certificate || !message) return;
    if (demoMode) {
      certificate.status = "Query forwarded";
      certificate.clinicQuery = message;
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Query forwarded to the instructor for this preview session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient
        .from("medical_certificates")
        .update({ status: "Query forwarded", clinic_query: message, updated_at: new Date().toISOString() })
        .eq("id", certificate.id));
      certificate.status = "Query forwarded";
      certificate.clinicQuery = message;
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Query forwarded to the submitting instructor.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "intervention-form") {
    const data = new FormData(form);
    const item = state.interventionItems.find((record) => record.id === data.get("attendance_id"));
    const note = String(data.get("note")).trim();
    if (!item || !note) return;
    if (demoMode) {
      state.interventions.unshift({
        id: `demo-intervention-${Date.now()}`,
        course_attendance_id: item.id,
        note,
        created_at: new Date().toISOString(),
      });
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Intervention saved for this preview session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient
        .from("interventions")
        .insert({
          course_attendance_id: item.id,
          instructor_id: state.user.id,
          note,
        }));
      document.querySelector(".modal-backdrop")?.remove();
      await loadInstructorData();
      render();
      toast("Intervention saved.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "add-course-form") {
    if (!["Administrator", "Dean / Program Chair"].includes(state.user.role)) {
      toast("Only a dean or administrator can manage course schedules.");
      return;
    }
    const data = new FormData(form);
    const isEditing = Object.prototype.hasOwnProperty.call(form.dataset, "courseIndex");
    const existingCourse = isEditing
      ? state.courses[Number(form.dataset.courseIndex)]
      : null;
    if (isEditing && !existingCourse) {
      toast("The selected course schedule could not be found. Refresh and try again.");
      return;
    }
    const course = {
      id: existingCourse?.id,
      instructorId: existingCourse?.instructorId || String(data.get("instructor_id") || ""),
      code: String(data.get("code")).trim().toUpperCase(),
      title: String(data.get("title")).trim(),
      schedule: String(data.get("schedule")).trim(),
      room: String(data.get("room")).trim(),
      section: String(data.get("section")).trim(),
      enrolled: existingCourse?.enrolled || 0,
    };
    if (!course.instructorId) {
      toast("Choose an assigned teacher for this course.");
      return;
    }
    const scheduleConflict = findScheduleConflict(course);
    if (scheduleConflict) {
      toast(scheduleConflict);
      return;
    }
    if (demoMode) {
      if (isEditing) Object.assign(existingCourse, course);
      else {
        course.instructorName = state.availableInstructors.find((instructor) => instructor.id === course.instructorId)?.name || "";
        state.courses.push({ ...course, roster: [] });
      }
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast(isEditing ? "Course schedule updated for this preview session." : "Course schedule added for this preview session.");
      return;
    }
    try {
      const courseData = {
          course_code: course.code,
          title: course.title,
          schedule: course.schedule,
          room: course.room,
          section: course.section,
      };
      let courseId = existingCourse?.id;
      if (isEditing) {
        requireSupabase(await supabaseClient
          .from("courses")
          .update(courseData)
          .eq("id", courseId));
      } else {
        const created = requireSupabase(await supabaseClient
          .from("courses")
          .insert({ ...courseData, instructor_id: course.instructorId })
          .select("id")
          .single());
        courseId = created.id;
      }
      const studentIds = data.getAll("student_ids").map(String);
      if (isEditing) {
        const existingStudentIds = (existingCourse.roster || []).map((student) => student.id);
        const addedStudentIds = studentIds.filter((studentId) => !existingStudentIds.includes(studentId));
        const removedStudentIds = existingStudentIds.filter((studentId) => !studentIds.includes(studentId));
        if (addedStudentIds.length) {
          requireSupabase(await supabaseClient
            .from("course_enrollments")
            .insert(addedStudentIds.map((studentId) => ({ course_id: courseId, student_id: studentId }))));
        }
        if (removedStudentIds.length) {
          requireSupabase(await supabaseClient
            .from("course_enrollments")
            .delete()
            .eq("course_id", courseId)
            .in("student_id", removedStudentIds));
        }
      } else if (studentIds.length > 0) {
        requireSupabase(await supabaseClient
          .from("course_enrollments")
          .insert(studentIds.map((studentId) => ({ course_id: courseId, student_id: studentId }))));
      }
      document.querySelector(".modal-backdrop")?.remove();
      await loadInstructorData();
      render();
      toast(isEditing ? "Course schedule updated in Supabase." : "Course schedule saved to Supabase.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "add-user-form") {
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim().toLowerCase();
    const username = String(data.get("username")).trim().toLowerCase();
    const idNumber = String(data.get("id_number") || "").trim();
    const role = String(data.get("role")).trim();
    const mode = demoMode ? "create" : String(data.get("mode") || "create");
    const temporaryPassword = String(data.get("temporary_password") || "");
    const passwordConfirmation = String(data.get("confirm_temporary_password") || "");
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[a-z0-9._-]{3,30}$/.test(username) || !supportedRoles.includes(role)) {
      toast("Enter a valid email, name, username, and system role.");
      return;
    }
    if (!["create", "assign"].includes(mode)) {
      toast("Choose whether to create a login or assign a role to an existing login.");
      return;
    }
    if (mode === "create" && (temporaryPassword.length < 8 || new TextEncoder().encode(temporaryPassword).length > 72)) {
      toast("The temporary password must be between 8 and 72 bytes.");
      return;
    }
    if (mode === "create" && temporaryPassword !== passwordConfirmation) {
      toast("The temporary password and confirmation do not match.");
      return;
    }
    const sameEmail = (user) => (user.email || "").toLowerCase() === email;
    if (mode === "create" && state.users.some(sameEmail)) {
      toast("An account with that email already exists. Choose the existing-login option to update its role.");
      return;
    }
    if (state.users.some((user) => !sameEmail(user) && (user.username || "").toLowerCase() === username)) {
      toast("That username is already in use.");
      return;
    }
    if (idNumber && state.users.some((user) => !sameEmail(user) && (user.idNumber || "").toLowerCase() === idNumber.toLowerCase())) {
      toast("That ID number is already in use.");
      return;
    }
    if (!demoMode) {
      if (state.user.role !== "Administrator") {
        toast("Only an administrator can assign account roles.");
        return;
      }
      if (!supabaseClient) {
        toast("Supabase is unavailable. The account was not changed.");
        return;
      }
      try {
        let account;
        if (mode === "create") {
          const { data: result, error } = await supabaseClient.functions.invoke("admin-create-user", {
            body: { name, email, username, idNumber, role, temporaryPassword },
          });
          if (error) {
            let message = error.message || "Account creation failed.";
            if (error.context && typeof error.context.clone === "function") {
              const responseBody = await error.context.clone().json().catch(() => null);
              if (responseBody && typeof responseBody.error === "string") message = responseBody.error;
            }
            throw new Error(message);
          }
          if (!result?.account) throw new Error("Supabase did not return the created account profile.");
          account = result.account;
        } else {
          const profile = requireSupabase(await supabaseClient
            .from("profiles")
            .select("id, email, full_name, username, id_number, role, status")
            .eq("email", email)
            .maybeSingle());
          if (!profile) {
            toast("No Supabase Auth account exists with that email.");
            return;
          }
          if (profile.id === state.user.id && role !== "Administrator") {
            toast("You cannot change your own administrator role.");
            return;
          }
          const updatedProfile = requireSupabase(await supabaseClient
            .from("profiles")
            .update({ full_name: name, username, id_number: idNumber || null, role })
            .eq("id", profile.id)
            .select("id, email, full_name, username, id_number, role, status")
            .single());
          account = {
            id: updatedProfile.id,
            email: updatedProfile.email,
            username: updatedProfile.username,
            idNumber: updatedProfile.id_number || "",
            name: updatedProfile.full_name || updatedProfile.username,
            role: updatedProfile.role,
            status: updatedProfile.status,
          };
        }
        const existingIndex = state.users.findIndex((user) => user.id === account.id);
        if (existingIndex < 0) state.users.push(account);
        else state.users[existingIndex] = account;
        document.querySelector(".modal-backdrop")?.remove();
        render();
        toast(mode === "create" ? `${name}'s account was created in Supabase.` : `${name}'s account role was updated in Supabase.`);
      } catch (error) {
        toast(error.message);
      }
      return;
    }
    state.users.push({
      id: `demo-${Date.now()}`,
      email,
      username,
      idNumber,
      name,
      role,
      password: temporaryPassword,
      status: "Active",
    });
    document.querySelector(".modal-backdrop")?.remove();
    render();
    toast(`${name} was added as ${role}.`);
    return;
  }
  if (form.id === "account-details-form") {
    const user = state.users.find((item) => item.id === form.dataset.userId);
    if (!user) {
      toast("This account is no longer available. Reload the user list and try again.");
      return;
    }
    const data = new FormData(form);
    const username = String(data.get("username") || "").trim().toLowerCase();
    const idNumber = String(data.get("id_number") || "").trim();
    if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
      toast("Use 3–30 letters, numbers, dots, underscores, or hyphens for the username.");
      return;
    }
    if (state.users.some((item) => item.id !== user.id && (item.username || "").toLowerCase() === username)) {
      toast("That username is already in use.");
      return;
    }
    if (idNumber && state.users.some((item) => item.id !== user.id && (item.idNumber || "").toLowerCase() === idNumber.toLowerCase())) {
      toast("That ID number is already in use.");
      return;
    }
    if (demoMode) {
      user.username = username;
      user.idNumber = idNumber;
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Account details updated for this preview session.");
      return;
    }
    try {
      const updated = requireSupabase(await supabaseClient
        .from("profiles")
        .update({ username, id_number: idNumber || null })
        .eq("id", user.id)
        .select("id, username, id_number")
        .single());
      user.username = updated.username;
      user.idNumber = updated.id_number || "";
      document.querySelector(".modal-backdrop")?.remove();
      render();
      toast("Account details saved.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "login-form") {
    const data = new FormData(form);
    state.loginIdentifier = String(data.get("email") || "").trim();
    if (demoMode) {
      const email = String(data.get("email")).trim().toLowerCase();
      const account = demoAccounts.find((demoAccount) => demoAccount.email === email);
      if (!account || String(data.get("password")) !== account.password) {
        state.loginError = "Invalid local preview email or password.";
        render();
        return;
      }
      state.loginError = "";
      state.user = { ...account };
      state.profile = { name: account.name, email: "" };
      state.page = roleLandingPage(account.role);
      await loadRoleData();
      render();
      return;
    }
    if (!backend.available) {
      state.loginError = "Supabase is not configured. Check supabase-config.js and reload.";
      render();
      return;
    }
    state.loginError = "";
    try {
      const { data: authResult, error } = await supabaseClient.auth.signInWithPassword({
        email: resolveAuthEmail(data.get("email")),
        password: String(data.get("password")),
      });
      if (error) throw error;
      if (!authResult.user) throw new Error("Supabase did not return an authenticated user.");
      await loadCurrentUser(authResult.user);
      backend.connected = true;
      await loadRoleData();
      render();
    } catch (error) {
      state.user = null;
      state.loginError = error.message || "Sign-in failed.";
      render();
    }
    return;
  }
  if (form.id === "password-form") {
    const data = new FormData(form);
    const currentPassword = String(data.get("current_password") || "");
    const newPassword = String(data.get("new_password") || "");
    const confirmation = String(data.get("confirm_password") || "");
    if (new TextEncoder().encode(newPassword).length < 8 || new TextEncoder().encode(newPassword).length > 72) {
      toast("The new password must be between 8 and 72 bytes.");
      return;
    }
    if (newPassword !== confirmation) {
      toast("The new password and confirmation do not match.");
      return;
    }
    if (demoMode) {
      const localAccount = demoAccounts.find((account) => account.id === state.user.id);
      if (!localAccount || localAccount.password !== currentPassword) {
        toast("The current password is incorrect.");
        return;
      }
      localAccount.password = newPassword;
      state.user.password = newPassword;
      form.reset();
      toast("Password changed for this preview session.");
      return;
    }
    try {
      const { data: reauthenticated, error: reauthenticationError } = await supabaseClient.auth.signInWithPassword({
        email: state.user.email,
        password: currentPassword,
      });
      if (reauthenticationError) throw new Error("The current password is incorrect.");
      if (reauthenticated.user?.id !== state.user.id) throw new Error("Password verification returned a different account.");
      requireSupabase(await supabaseClient.auth.updateUser({ password: newPassword }));
      form.reset();
      toast("Password changed in Supabase.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "profile-form") {
    const data = new FormData(form);
    if (demoMode) {
      const name = String(data.get("name")).trim();
      state.user = { ...state.user, name };
      state.profile = { name, email: state.profile.email };
      const user = state.users.find((sample) => sample.id === state.user.id);
      if (user) user.name = name;
      render();
      toast("Local profile updated for this session.");
      return;
    }
    try {
      const name = String(data.get("name")).trim();
      const result = requireSupabase(await supabaseClient
        .from("profiles")
        .update({ full_name: name })
        .eq("id", state.user.id)
        .select("id, email, full_name, role, status")
        .single());
      state.user = { ...state.user, name: result.full_name };
      state.profile = { name: result.full_name, email: result.email };
      render();
      toast("Profile saved.");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (form.id === "preferences-form") {
    const data = new FormData(form);
    const preferences = { alerts: data.has("alerts"), email: data.has("email"), sync: data.has("sync") };
    if (demoMode) {
      state.preferences = preferences;
      render();
      toast("Local preferences updated for this session.");
      return;
    }
    try {
      requireSupabase(await supabaseClient
        .from("user_preferences")
        .upsert({
          user_id: state.user.id,
          alerts_enabled: preferences.alerts,
          email_reports_enabled: preferences.email,
          offline_sync_enabled: preferences.sync,
          updated_at: new Date().toISOString(),
        }, { onConflict: "user_id" }));
      state.preferences = preferences;
      render();
      toast("Preferences saved.");
    } catch (error) {
      toast(error.message);
    }
  }
});
app.addEventListener("input", (event) => {
  if (event.target.id === "login-email") {
    state.loginIdentifier = event.target.value;
    state.loginError = "";
  }
  if (event.target.id === "user-search") {
    const position = event.target.selectionStart;
    state.search = event.target.value;
    const scrollY = window.scrollY;
    const search = document.querySelector("#user-search");
    search?.focus();
    search?.setSelectionRange(position, position);
    window.scrollTo(0, scrollY);
  }
  if (event.target.id === "clinic-record-search") {
    const position = event.target.selectionStart;
    state.search = event.target.value;
    const scrollY = window.scrollY;
    render();
    const search = document.querySelector("#clinic-record-search");
    search?.focus();
    search?.setSelectionRange(position, position);
    window.scrollTo(0, scrollY);
  }
});
app.addEventListener("change", (event) => {
  if (event.target.id === "new-user-mode") {
    const isCreating = event.target.value === "create";
    const passwordFields = document.querySelector("#temporary-password-fields");
    const temporaryPassword = document.querySelector("#new-user-password");
    const passwordConfirmation = document.querySelector("#confirm-temporary-password");
    const submitButton = document.querySelector("#account-submit-button");
    const actionNote = document.querySelector("#account-action-note");
    if (passwordFields && temporaryPassword && passwordConfirmation && submitButton) {
      passwordFields.hidden = !isCreating;
      temporaryPassword.required = isCreating;
      passwordConfirmation.required = isCreating;
      submitButton.textContent = isCreating ? "Create account" : "Assign role";
      if (actionNote) {
        actionNote.textContent = isCreating
          ? "The account is created in Supabase Auth and assigned the selected role. Share the temporary password with its owner privately."
          : "The email must already exist in Supabase Auth. This only updates its profile and role.";
      }
    }
  }
  if (event.target.id === "period-select") {
    state.period = event.target.value;
    toast(`Showing ${state.period.toLowerCase()} reference data.`);
  }
  if (event.target.id === "active-course-select") {
    state.activeCourseIndex = Number(event.target.value) || 0;
    render();
  }
  if (event.target.id === "record-filter-student") {
    state.studentRecordFilters.student = event.target.value;
    render();
  }
  if (event.target.id === "record-filter-instructor") {
    state.studentRecordFilters.instructor = event.target.value;
    render();
  }
  if (event.target.id === "record-filter-course") {
    state.studentRecordFilters.course = event.target.value;
    render();
  }
  if (event.target.id === "record-filter-year") {
    state.studentRecordFilters.year = event.target.value;
    state.studentRecordFilters.section = "";
    render();
  }
  if (event.target.id === "record-filter-section") {
    state.studentRecordFilters.section = event.target.value;
    render();
  }
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") document.querySelector(".modal-backdrop")?.remove();
});
async function initializeApp() {
  if (demoMode) {
    render();
    return;
  }
  if (!supabaseClient) {
    backend.error = "Supabase client or project configuration did not load. Check your internet connection and supabase-config.js.";
    render();
    return;
  }
  try {
    const settingsResponse = await fetch(
      `${window.ATTEND_SUPABASE_CONFIG.url}/auth/v1/settings`,
      { headers: { apikey: window.ATTEND_SUPABASE_CONFIG.publishableKey } }
    );
    if (!settingsResponse.ok) {
      throw new Error("Supabase rejected the project URL or public key in supabase-config.js.");
    }
    const schemaCheck = await supabaseClient.from("profiles").select("id").limit(1);
    if (schemaCheck.error) {
      throw new Error("Supabase is reachable, but its schema is not ready. Run supabase-setup.sql in the Supabase SQL Editor.");
    }
    backend.connected = true;
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session?.user) {
      await loadCurrentUser(data.session.user);
      await loadRoleData();
    }
  } catch (error) {
    backend.error = error.message || "Unable to connect to Supabase.";
    state.user = null;
  }
  render();
}
initializeApp();
