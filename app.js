/**
 * Sri Rahula College - School Management System
 * Core Frontend Business Logic & UI Controller
 */

// ==========================================
// 1. DATA MODELS & SCHEMAS (STATE DEFINITION)
// ==========================================

let state = {
  students: [],
  subjects: {},
  marks: [],
  session: { isLoggedIn: false }
};

// Default subjects configuration
const DEFAULT_SUBJECTS = {
   "6-9": [
    "Sinhala",
    "Mathematics",
    "English",
    "Buddhism",
    "History",
    "Science",
    "Civic Education",
    "Health Science",
    "ICT",
    "PTS",
    "Tamil",
    "Aesthetic"
  ],
  "10-11-main": [
    "Sinhala",
    "Mathematics",
    "English",
    "Buddhism",
    "History",
    "Science"
  ],
  "buckets": {
    "1": ["Commerce", "Geography", "Civic Education"],
    "2": ["Art", "Music", "Dancing", "Sinhala Literature"],
    "3": ["ICT", "Health Science", "Home Science"]
  },
  "12-13-Art": ["English", "ICT", "BC", "Sinhala", "Geography", "Economics", "Business Studies", "Accounting"],
  "12-13-Commerce": ["English", "ICT", "BC", "Sinhala", "Geography", "Economics", "Business Studies", "Accounting"]
};

// ==========================================
// 2. DATA SEEDING (SAMPLE DATA GENERATOR)
// ==========================================

const SAMPLE_STUDENTS = [
  { id: "SR-2023-0001", fullName: "Rahul Kaveesha Silva", dob: "2013-05-12", address: "142/A, Kandy Road, Kiribathgoda", guardianName: "P. H. Silva", guardianContact: "0771234567", admissionDate: "2023-01-10", status: "Active", currentGrade: "8" },
  { id: "SR-2023-0002", fullName: "Imasha Dilhani Perera", dob: "2013-08-22", address: "55, Colombo Road, Gampaha", guardianName: "W. M. Perera", guardianContact: "0719876543", admissionDate: "2023-01-10", status: "Active", currentGrade: "8" },
  { id: "SR-2021-0010", fullName: "Dananjaya Bandara", dob: "2011-02-15", address: "10, Temple Road, Kelaniya", guardianName: "K. Bandara", guardianContact: "0723456789", admissionDate: "2021-01-08", status: "Active", currentGrade: "10", bucketSubjects: ["Geography", "Art", "Information & Communication Tech (ICT)"] },
  { id: "SR-2021-0011", fullName: "Sithmi Nimasha Jayasekara", dob: "2011-11-04", address: "88/3, Station Road, Ragama", guardianName: "L. Jayasekara", guardianContact: "0765432109", admissionDate: "2021-01-08", status: "Active", currentGrade: "10", bucketSubjects: ["Business & Accounting Studies", "Sinhala Literature", "Information & Communication Tech (ICT)"] },
  { id: "SR-2020-0045", fullName: "Nisal Prabodha Alwis", dob: "2010-04-30", address: "24, Welgama, Kadawatha", guardianName: "G. Alwis", guardianContact: "0701112223", admissionDate: "2020-01-05", status: "Active", currentGrade: "11", bucketSubjects: ["Civic Education", "Eastern Music", "Design & Tech"] },
  { id: "SR-2019-0012", fullName: "Kavindi Yashodara Rajapaksha", dob: "2009-09-18", address: "67, Vihara Mawatha, Kelaniya", guardianName: "M. Rajapaksha", guardianContact: "0778889990", admissionDate: "2019-01-15", status: "Active", currentGrade: "12 Art" },
  { id: "SR-2019-0034", fullName: "Sandun Chamara Fernando", dob: "2009-12-05", address: "12, Church Street, Wattala", guardianName: "D. Fernando", guardianContact: "0756667778", admissionDate: "2019-01-15", status: "Active", currentGrade: "12 Commerce" },
  { id: "SR-2018-0005", fullName: "Manuja Shehan Gunawardena", dob: "2008-01-20", address: "19, Lake Road, Peliyagoda", guardianName: "A. Gunawardena", guardianContact: "0785554443", admissionDate: "2018-01-07", status: "Active", currentGrade: "13 Commerce" },
  { id: "SR-2018-0022", fullName: "Tharushi Dewmini Wijesinghe", dob: "2008-06-14", address: "405, Galle Road, Colombo 3", guardianName: "N. Wijesinghe", guardianContact: "0712223334", admissionDate: "2018-01-07", status: "Left", leavingDate: "2025-10-12", currentGrade: "12 Art" },
  { id: "SR-2017-0003", fullName: "Lakshan Udara Senanayake", dob: "2007-03-05", address: "33, Flower Road, Colombo 7", guardianName: "S. Senanayake", guardianContact: "0774443332", admissionDate: "2017-01-05", status: "Graduated", currentGrade: "Graduated" }
];

const SAMPLE_MARKS = [
  { studentId: "SR-2023-0001", academicYear: 2026, term: "1st Term", marks: { "Buddhist Philosophy / Religion": 85, "Sinhala Language & Literature": 78, "English Language": 92, "Mathematics": 88, "Science": 90, "History": 84, "Geography": 80, "Civic Education": 75, "Health & Physical Education": 95, "Aesthetic Art (Art/Music/Dance/Drama)": 88, "Practical & Technical Studies": 82, "Second Language (Tamil/French)": 70 }, total: 1007, average: 83.92 },
  { studentId: "SR-2023-0001", academicYear: 2026, term: "1st Term", marks: { "Sinhala": 85, "Mathematics": 78, "English": 92, "Buddhism": 88, "History": 90, "Science": 84, "Civic Education": 80, "Health Science": 75, "ICT": 95, "PTS": 88, "Tamil": 70, "Aesthetic": 88 }, total: 1007, average: 83.92 },
  { studentId: "SR-2021-0010", academicYear: 2026, term: "1st Term", marks: { "Buddhist Philosophy / Religion": 75, "Sinhala Language & Literature": 82, "English Language": 78, "Mathematics": 90, "Science": 85, "History": 80, "Geography": 78, "Art": 88, "Information & Communication Tech (ICT)": 92 }, total: 748, average: 83.11 },
  { studentId: "SR-2021-0011", academicYear: 2026, term: "1st Term", marks: { "Buddhist Philosophy / Religion": 88, "Sinhala Language & Literature": 90, "English Language": 85, "Mathematics": 94, "Science": 89, "History": 85, "Business & Accounting Studies": 92, "Sinhala Literature": 87, "Information & Communication Tech (ICT)": 95 }, total: 810, average: 90.00 }
];

// ==========================================
// 3. STORAGE & STATE MANAGEMENT
// ==========================================

function ensureDefaultSubjects() {
  if (!state.subjects) {
    state.subjects = {};
  }

  const mergedSubjects = JSON.parse(JSON.stringify(DEFAULT_SUBJECTS));

  Object.keys(mergedSubjects).forEach((key) => {
    if (key === "buckets") {
      if (!state.subjects.buckets) {
        state.subjects.buckets = {};
      }
      Object.keys(mergedSubjects.buckets).forEach((bucketKey) => {
        const existing = Array.isArray(state.subjects.buckets[bucketKey]) ? state.subjects.buckets[bucketKey] : [];
        state.subjects.buckets[bucketKey] = Array.from(new Set([...existing, ...mergedSubjects.buckets[bucketKey]]));
      });
    } else {
      const existing = Array.isArray(state.subjects[key]) ? state.subjects[key] : [];
      state.subjects[key] = Array.from(new Set([...existing, ...mergedSubjects[key]]));
    }
  });
}

function loadState() {
  const localData = localStorage.getItem("sri_rahula_sms_state");
  if (localData) {
    state = JSON.parse(localData);
    ensureDefaultSubjects();
    saveState();
  } else {
    // Initial Seed
    state.students = SAMPLE_STUDENTS;
    state.subjects = JSON.parse(JSON.stringify(DEFAULT_SUBJECTS));
    state.marks = SAMPLE_MARKS;
    state.session = { isLoggedIn: false };
    saveState();
  }
}

function saveState() {
  localStorage.setItem("sri_rahula_sms_state", JSON.stringify(state));
}

// ==========================================
// 4. CORE CONTROLLERS & EVENT BINDINGS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initApp();
  
  // Timer execution
  setInterval(updateSystemTime, 1000);
  updateSystemTime();
});

function initApp() {
  // Check auth session
  if (state.session.isLoggedIn) {
    showDashboardPortal();
  } else {
    showLoginOverlay();
  }

  // Setup DOM Event Listeners
  document.getElementById("login-form").addEventListener("submit", handleLoginSubmit);
  document.getElementById("logout-btn").addEventListener("click", handleLogout);
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  
  // Navigation Links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-target");
      switchView(target);
    });
  });

  // Quick action redirect clicks
  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetView = btn.getAttribute("data-nav");
      switchView(targetView);
    });
  });

  // Student Registry Forms & Inputs
  document.getElementById("student-search-input").addEventListener("input", renderStudentsTable);
  document.getElementById("student-filter-grade").addEventListener("change", renderStudentsTable);
  document.getElementById("student-filter-status").addEventListener("change", renderStudentsTable);
  document.getElementById("student-reg-form").addEventListener("submit", handleStudentRegistration);
  document.getElementById("reg-grade").addEventListener("change", toggleBucketSelectors);
  document.getElementById("reg-status").addEventListener("change", toggleLeavingDateSelector);

  // Exam Marks Filters & Forms
  document.getElementById("load-marks-btn").addEventListener("click", loadClassRankings);
  document.getElementById("marks-entry-form").addEventListener("submit", handleMarksSaving);
  document.getElementById("enter-marks-btn").addEventListener("click", () => {
    const grade = document.getElementById("marks-filter-grade").value;
    const year = parseInt(document.getElementById("marks-filter-year").value);
    const term = document.getElementById("marks-filter-term").value;
    openClassBulkMarksEntry(grade, year, term);
  });

  // Promotion Controls
  document.getElementById("promotion-source-grade").addEventListener("change", updatePromotionTargetDisplay);
  document.getElementById("load-promotion-list-btn").addEventListener("click", loadPromotionList);
  document.getElementById("select-all-promo").addEventListener("click", () => toggleAllPromoCheckboxes(true));
  document.getElementById("deselect-all-promo").addEventListener("click", () => toggleAllPromoCheckboxes(false));
  document.getElementById("execute-promotion-btn").addEventListener("click", handleExecutePromotion);
  document.getElementById("confirm-stream-promo-btn").addEventListener("click", handleConfirmStreamPromotion);

  // Initialize theme
  const savedTheme = localStorage.getItem("src_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
  
  // Set default admission date to today
  document.getElementById("reg-admission-date").valueAsDate = new Date();
  
  // Render views initial configurations
  updatePromotionTargetDisplay();
}

// System clock
function updateSystemTime() {
  const systemTimeSpan = document.getElementById("system-time");
  if (systemTimeSpan) {
    const now = new Date();
    systemTimeSpan.innerText = now.toLocaleString("en-US", {
      year: 'numeric', month: 'short', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
    });
  }
}

// ==========================================
// 5. THEME & VIEW SWITCHING
// ==========================================

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("src_theme", newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const icon = document.querySelector(".theme-icon");
  if (theme === "light") {
    icon.innerHTML = `<path d="M20 8.69V4h-4.69L12 .69 8.69 4H4v4.69L.69 12 4 15.31V20h4.69L12 23.31 15.31 20H20v-4.69L23.31 12 20 8.69zM12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-10c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"/>`;
  } else {
    icon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c-.39-.39-1.02-.39-1.41 0L16.95 7.05c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41zm-12.37 12.37c-.39-.39-1.02-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l1.06-1.06c.38-.39.38-1.02 0-1.41z"/>`;
  }
}

function switchView(viewId) {
  // Hide all sections
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active-view"));
  
  // Show target section
  const targetSec = document.getElementById(viewId);
  if (targetSec) targetSec.classList.add("active-view");

  // Update active sidebar nav button
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("data-target") === viewId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Breadcrumb Title change
  const titles = {
    "dashboard-view": "Dashboard",
    "students-view": "Student Registry",
    "subjects-view": "Subjects Config",
    "marks-view": "Exam Marks",
    "promotions-view": "Promotions"
  };
  document.getElementById("current-view-title").innerText = titles[viewId] || "Portal";

  // Trigger sub-view updates
  if (viewId === "dashboard-view") renderDashboardStats();
  if (viewId === "students-view") renderStudentsTable();
  if (viewId === "subjects-view") renderSubjectsConfigs();
  if (viewId === "promotions-view") loadPromotionList();
}

// ==========================================
// 6. ADMIN AUTH CONTROL
// ==========================================

function showLoginOverlay() {
  document.getElementById("login-overlay").classList.remove("hidden");
  document.getElementById("app-wrapper").classList.add("hidden");
}

function showDashboardPortal() {
  document.getElementById("login-overlay").classList.add("hidden");
  document.getElementById("app-wrapper").classList.remove("hidden");
  switchView("dashboard-view");
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("username").value.trim();
  const passwordInput = document.getElementById("password").value;
  const loginError = document.getElementById("login-error");

  if (usernameInput === "admin" && passwordInput === "admin123") {
    state.session.isLoggedIn = true;
    saveState();
    loginError.innerText = "";
    showDashboardPortal();
  } else {
    loginError.innerText = "Invalid credentials. Please try again.";
  }
}

function handleLogout() {
  state.session.isLoggedIn = false;
  saveState();
  showLoginOverlay();
}

// ==========================================
// 7. DASHBOARD VIEWS ENGINE
// ==========================================

function renderDashboardStats() {
  const active = state.students.filter(s => s.status === "Active").length;
  const juniorActive = state.students.filter(s => s.status === "Active" && ["6", "7", "8", "9", "10", "11"].includes(s.currentGrade)).length;
  const seniorActive = state.students.filter(s => s.status === "Active" && (s.currentGrade.startsWith("12") || s.currentGrade.startsWith("13"))).length;

  document.getElementById("stat-active-students").innerText = active;
  document.getElementById("stat-junior-students").innerText = juniorActive;
  document.getElementById("stat-senior-students").innerText = seniorActive;

  renderEnrollmentChart();
}

function renderEnrollmentChart() {
  const chartSvg = document.getElementById("enrollment-chart");
  if (!chartSvg) return;

  // Clear SVG
  chartSvg.innerHTML = "";

  const grades = [
    "6", "7", "8", "9", "10", "11", "12 Art", "12 Commerce", "13 Art", "13 Commerce"
  ];
  
  // Calculate counts
  const counts = {};
  grades.forEach(g => {
    counts[g] = state.students.filter(s => s.status === "Active" && s.currentGrade === g).length;
  });

  const maxVal = Math.max(...Object.values(counts), 4); // Min ceiling of 4 for better proportions
  const width = 600;
  const height = 250;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  
  const barWidth = (chartWidth / grades.length) * 0.6;
  const gapWidth = (chartWidth / grades.length) * 0.4;

  // X Axis Line
  const xAxis = document.createElementNS("http://www.w3.org/2000/svg", "line");
  xAxis.setAttribute("x1", paddingLeft);
  xAxis.setAttribute("y1", height - paddingBottom);
  xAxis.setAttribute("x2", width - paddingRight);
  xAxis.setAttribute("y2", height - paddingBottom);
  xAxis.setAttribute("class", "axis-line");
  chartSvg.appendChild(xAxis);

  // Y Axis Line
  const yAxis = document.createElementNS("http://www.w3.org/2000/svg", "line");
  yAxis.setAttribute("x1", paddingLeft);
  yAxis.setAttribute("y1", paddingTop);
  yAxis.setAttribute("x2", paddingLeft);
  yAxis.setAttribute("y2", height - paddingBottom);
  yAxis.setAttribute("class", "axis-line");
  chartSvg.appendChild(yAxis);

  // Render bars
  grades.forEach((g, i) => {
    const val = counts[g];
    const barHeight = (val / maxVal) * chartHeight;
    const x = paddingLeft + i * (barWidth + gapWidth) + gapWidth / 2;
    const y = height - paddingBottom - barHeight;

    // Rectangle
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", barWidth);
    rect.setAttribute("height", Math.max(barHeight, 2)); // Show a thin line even for 0
    rect.setAttribute("class", "bar-chart-rect");
    rect.setAttribute("title", `${g}: ${val} students`);
    chartSvg.appendChild(rect);

    // Label under axis
    const textLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    textLabel.setAttribute("x", x + barWidth / 2);
    textLabel.setAttribute("y", height - paddingBottom + 18);
    textLabel.setAttribute("class", "bar-chart-label");
    textLabel.textContent = g;
    chartSvg.appendChild(textLabel);

    // Value on top of bar
    if (val > 0) {
      const textVal = document.createElementNS("http://www.w3.org/2000/svg", "text");
      textVal.setAttribute("x", x + barWidth / 2);
      textVal.setAttribute("y", y - 6);
      textVal.setAttribute("class", "bar-chart-val");
      textVal.textContent = val;
      chartSvg.appendChild(textVal);
    }
  });
}

// ==========================================
// 8. STUDENT REGISTRY (CRUD OPERATIONS)
// ==========================================

function toggleBucketSelectors() {
  const gradeSel = document.getElementById("reg-grade").value;
  const bucketsRow = document.getElementById("reg-buckets-row");
  
  if (gradeSel === "10" || gradeSel === "11") {
    bucketsRow.classList.remove("hidden");
    
    // Populate Bucket options
    const b1 = document.getElementById("reg-bucket-1");
    const b2 = document.getElementById("reg-bucket-2");
    const b3 = document.getElementById("reg-bucket-3");
    
    b1.innerHTML = "";
    b2.innerHTML = "";
    b3.innerHTML = "";

    state.subjects.buckets["1"].forEach(opt => {
      b1.innerHTML += `<option value="${opt}">${opt}</option>`;
    });
    state.subjects.buckets["2"].forEach(opt => {
      b2.innerHTML += `<option value="${opt}">${opt}</option>`;
    });
    state.subjects.buckets["3"].forEach(opt => {
      b3.innerHTML += `<option value="${opt}">${opt}</option>`;
    });
  } else {
    bucketsRow.classList.add("hidden");
  }
}

function toggleLeavingDateSelector() {
  const statusSel = document.getElementById("reg-status").value;
  const leavingWrapper = document.getElementById("leaving-date-wrapper");
  
  if (statusSel === "Left") {
    leavingWrapper.classList.remove("hidden");
    document.getElementById("reg-leaving-date").setAttribute("required", "required");
    if (!document.getElementById("reg-leaving-date").value) {
      document.getElementById("reg-leaving-date").valueAsDate = new Date();
    }
  } else {
    leavingWrapper.classList.add("hidden");
    document.getElementById("reg-leaving-date").removeAttribute("required");
  }
}

function renderStudentsTable() {
  const tbody = document.getElementById("students-list-body");
  const searchQuery = document.getElementById("student-search-input").value.toLowerCase().trim();
  const filterGrade = document.getElementById("student-filter-grade").value;
  const filterStatus = document.getElementById("student-filter-status").value;
  const placeholder = document.getElementById("no-students-placeholder");

  tbody.innerHTML = "";

  const filtered = state.students.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchQuery) || student.id.toLowerCase().includes(searchQuery);
    const matchesGrade = filterGrade === "all" || student.currentGrade === filterGrade;
    const matchesStatus = filterStatus === "all" || student.status === filterStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  if (filtered.length === 0) {
    placeholder.classList.remove("hidden");
    return;
  }
  
  placeholder.classList.add("hidden");

  // Sort by ID descending
  filtered.sort((a, b) => b.id.localeCompare(a.id));

  filtered.forEach(student => {
    let statusClass = "badge-active";
    if (student.status === "Left") statusClass = "badge-left";
    if (student.status === "Graduated") statusClass = "badge-graduated";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${student.id}</strong></td>
      <td>${student.fullName}</td>
      <td>${student.currentGrade === "Graduated" ? "Alumni" : "Grade " + student.currentGrade}</td>
      <td>${student.admissionDate}</td>
      <td><span class="badge ${statusClass}">${student.status}</span></td>
      <td>
        <div class="table-actions">
          <button class="btn-table-action blue" onclick="viewStudentProfile('${student.id}')" title="View Report / Profile">
            <svg viewBox="0 0 24 24" class="table-action-icon"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
          </button>
          <button class="btn-table-action gold" onclick="openEditStudentModal('${student.id}')" title="Edit Student">
            <svg viewBox="0 0 24 24" class="table-action-icon"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </button>
          <button class="btn-table-action red" onclick="deleteStudent('${student.id}')" title="Delete Permanent">
            <svg viewBox="0 0 24 24" class="table-action-icon"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function handleStudentRegistration(e) {
  e.preventDefault();

  const editId = document.getElementById("student-edit-id").value;
  const fullName = document.getElementById("reg-full-name").value.trim();
  const dob = document.getElementById("reg-dob").value;
  const address = document.getElementById("reg-address").value.trim();
  const guardianName = document.getElementById("reg-guardian-name").value.trim();
  const guardianContact = document.getElementById("reg-guardian-contact").value.trim();
  const admissionDate = document.getElementById("reg-admission-date").value;
  const currentGrade = document.getElementById("reg-grade").value;
  const status = document.getElementById("reg-status").value;
  const leavingDate = status === "Left" ? document.getElementById("reg-leaving-date").value : null;

  // Build bucket subjects list
  let bucketSubjects = [];
  if (currentGrade === "10" || currentGrade === "11") {
    bucketSubjects = [
      document.getElementById("reg-bucket-1").value,
      document.getElementById("reg-bucket-2").value,
      document.getElementById("reg-bucket-3").value
    ];
  }

  if (editId) {
    // Edit mode
    const idx = state.students.findIndex(s => s.id === editId);
    if (idx !== -1) {
      state.students[idx] = {
        ...state.students[idx],
        fullName, dob, address, guardianName, guardianContact,
        admissionDate, currentGrade, status, leavingDate, bucketSubjects
      };
      
      // If student is set to Left, keep grade but tag it
      if (status === "Left" && !leavingDate) {
        state.students[idx].leavingDate = new Date().toISOString().split('T')[0];
      }
    }
  } else {
    // Add mode - use admission number from form
    const admissionId = document.getElementById("reg-admission-id").value.trim();
    
    if (!admissionId) {
      alert("Please enter an Admission Number / ID.");
      return;
    }
    
    // Check for duplicate admission ID
    if (state.students.some(s => s.id === admissionId)) {
      alert(`A student with Admission ID "${admissionId}" already exists. Please use a unique ID.`);
      return;
    }

    const newStudent = {
      id: admissionId,
      fullName, dob, address, guardianName, guardianContact,
      admissionDate, currentGrade, status, leavingDate, bucketSubjects
    };
    
    state.students.push(newStudent);
  }

  saveState();
  closeModal("register-modal");
  renderStudentsTable();
  renderDashboardStats();
}

function openEditStudentModal(studentId) {
  const student = state.students.find(s => s.id === studentId);
  if (!student) return;

  document.getElementById("modal-title").innerText = "Edit Student Profile";
  document.getElementById("student-edit-id").value = student.id;
  document.getElementById("reg-admission-id").value = student.id;
  document.getElementById("reg-admission-id").disabled = true;
  document.getElementById("reg-full-name").value = student.fullName;
  document.getElementById("reg-dob").value = student.dob;
  document.getElementById("reg-address").value = student.address;
  document.getElementById("reg-guardian-name").value = student.guardianName;
  document.getElementById("reg-guardian-contact").value = student.guardianContact;
  document.getElementById("reg-admission-date").value = student.admissionDate;
  document.getElementById("reg-grade").value = student.currentGrade;
  
  // Show status wrapper for editing
  document.getElementById("reg-status-wrapper").classList.remove("hidden");
  document.getElementById("reg-status").value = student.status;
  
  toggleBucketSelectors();
  toggleLeavingDateSelector();

  if (student.status === "Left") {
    document.getElementById("reg-leaving-date").value = student.leavingDate || "";
  }

  if (student.currentGrade === "10" || student.currentGrade === "11") {
    if (student.bucketSubjects && student.bucketSubjects.length === 3) {
      document.getElementById("reg-bucket-1").value = student.bucketSubjects[0];
      document.getElementById("reg-bucket-2").value = student.bucketSubjects[1];
      document.getElementById("reg-bucket-3").value = student.bucketSubjects[2];
    }
  }

  showModal("register-modal");
}

function deleteStudent(studentId) {
  if (confirm(`Are you absolutely sure you want to delete student ${studentId} permanently? This will also remove their exam records.`)) {
    state.students = state.students.filter(s => s.id !== studentId);
    state.marks = state.marks.filter(m => m.studentId !== studentId);
    saveState();
    renderStudentsTable();
    renderDashboardStats();
  }
}

// ==========================================
// 9. SUBJECTS CONFIG ENGINE
// ==========================================

function renderSubjectsConfigs() {
  // Render Grade 6-9
  renderListEditor("6-9", "subjects-list-6-9");
  
  // Render Grade 10-11 main
  renderListEditor("10-11-main", "subjects-list-10-11-main");

  // Render Grade 12-13 streams
  renderListEditor("12-13-Art", "subjects-list-12-13-art");
  renderListEditor("12-13-Commerce", "subjects-list-12-13-commerce");

  // Render Bucket subjects
  renderBucketListEditor(1, "subjects-list-bucket-1");
  renderBucketListEditor(2, "subjects-list-bucket-2");
  renderBucketListEditor(3, "subjects-list-bucket-3");
}

function renderListEditor(key, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  
  state.subjects[key].forEach((subject, idx) => {
    const div = document.createElement("div");
    div.className = "subject-edit-row";
    // If subject is aesthetic placeholder, render a select with options
    if (subject.toLowerCase().includes("aesthetic")) {
      const options = ["Art", "Dancing", "Music"];
      const select = document.createElement("select");
      select.dataset.key = key;
      select.dataset.index = idx;
      options.forEach(opt => {
        const optEl = document.createElement("option");
        optEl.value = opt;
        optEl.textContent = opt;
        if (opt === subject) optEl.selected = true;
        select.appendChild(optEl);
      });
      const removeBtn = document.createElement("button");
      removeBtn.className = "btn-remove-subject";
      removeBtn.innerHTML = "&times;";
      removeBtn.onclick = () => removeSubjectKey(key, idx);
      div.appendChild(select);
      div.appendChild(removeBtn);
    } else {
      const input = document.createElement("input");
      input.type = "text";
      input.value = subject;
      input.dataset.key = key;
      input.dataset.index = idx;
      const removeBtn = document.createElement("button");
      removeBtn.className = "btn-remove-subject";
      removeBtn.innerHTML = "&times;";
      removeBtn.onclick = () => removeSubjectKey(key, idx);
      div.appendChild(input);
      div.appendChild(removeBtn);
    }
    container.appendChild(div);
  });
}

function addSubjectInput(key) {
  state.subjects[key].push(`New Subject`);
  renderSubjectsConfigs();
}

function removeSubjectKey(key, idx) {
  state.subjects[key].splice(idx, 1);
  renderSubjectsConfigs();
}

function saveSubjects(key) {
  const containerId = {
    "6-9": "subjects-list-6-9",
    "10-11-main": "subjects-list-10-11-main",
    "12-13-Art": "subjects-list-12-13-art",
    "12-13-Commerce": "subjects-list-12-13-commerce"
  }[key];
  const container = document.getElementById(containerId);
  if (!container) return;
  // Capture both input and select elements
  const elements = container.querySelectorAll('input, select');
  const list = [];
  elements.forEach(el => {
    const val = el.value.trim();
    if (val) list.push(val);
  });

  state.subjects[key] = list;
  saveState();
  alert("Subjects updated successfully!");
  renderSubjectsConfigs();
}

// Buckets specifically
function renderBucketListEditor(bucketNum, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  state.subjects.buckets[bucketNum].forEach((option, idx) => {
    const div = document.createElement("div");
    div.className = "subject-edit-row";
    // Create select element for bucket options
    const select = document.createElement("select");
    select.dataset.bucket = bucketNum;
    select.dataset.index = idx;
    // Populate with all possible options for this bucket
    const allOptions = state.subjects.buckets[bucketNum];
    allOptions.forEach(opt => {
      const optEl = document.createElement("option");
      optEl.value = opt;
      optEl.textContent = opt;
      if (opt === option) optEl.selected = true;
      select.appendChild(optEl);
    });
    const removeBtn = document.createElement("button");
    removeBtn.className = "btn-remove-subject";
    removeBtn.innerHTML = "&times;";
    removeBtn.onclick = () => removeBucketOption(bucketNum, idx);
    div.appendChild(select);
    div.appendChild(removeBtn);
    container.appendChild(div);
  });
}

function addBucketOptionInput(bucketNum) {
  state.subjects.buckets[bucketNum].push("New Option");
  renderSubjectsConfigs();
}

function removeBucketOption(bucketNum, idx) {
  state.subjects.buckets[bucketNum].splice(idx, 1);
  renderSubjectsConfigs();
}

function saveBucketSubjects() {
  for (let bNum = 1; bNum <= 3; bNum++) {
    const selects = document.querySelectorAll(`#subjects-list-bucket-${bNum} select`);
    const list = [];
    selects.forEach(sel => {
      const val = sel.value.trim();
      if (val) list.push(val);
    });
    state.subjects.buckets[bNum] = list;
  }
  saveState();
  alert("Bucket subject lists updated successfully!");
  renderSubjectsConfigs();
}

// ==========================================
// 10. EXAM MARKS ENGINE
// ==========================================

function getStudentOptionalSubjects(student) {
  if (!student) return [];

  const grade = student.currentGrade;
  if (grade === "10" || grade === "11") {
    return Array.isArray(student.bucketSubjects) ? student.bucketSubjects.filter(Boolean) : [];
  }

  if (grade === "12 Art" || grade === "13 Art" || grade === "12 Commerce" || grade === "13 Commerce") {
    return Array.isArray(student.streamSubjects) ? student.streamSubjects.filter(Boolean) : [];
  }

  return [];
}

function getSubjectsForStudent(student) {
  const grade = student.currentGrade;
  const optionalSubjects = getStudentOptionalSubjects(student);

  if (grade === "6" || grade === "7" || grade === "8" || grade === "9") {
    const baseSubjects = [...(state.subjects["6-9"] || [])];
    const aestheticIndex = baseSubjects.findIndex((subject) => subject === "Aesthetic");
    if (aestheticIndex !== -1) {
      baseSubjects[aestheticIndex] = student.aestheticSubject || "Art";
    }
    return baseSubjects;
  }

  if (grade === "10" || grade === "11") {
    const mainList = state.subjects["10-11-main"] || [];
    return Array.from(new Set([...mainList, ...optionalSubjects]));
  }

  if (grade === "12 Art" || grade === "13 Art") {
    const mainSubject = student.mainSubject || "English";
    return Array.from(new Set([mainSubject, ...optionalSubjects]));
  }

  if (grade === "12 Commerce" || grade === "13 Commerce") {
    const mainSubject = student.mainSubject || "English";
    return Array.from(new Set([mainSubject, ...optionalSubjects]));
  }

  return [];
}

function loadClassRankings() {
  const year = parseInt(document.getElementById("marks-filter-year").value);
  const term = document.getElementById("marks-filter-term").value;
  const grade = document.getElementById("marks-filter-grade").value;

  const headerRow = document.getElementById("rankings-table-header");
  const tbody = document.getElementById("rankings-table-body");
  
  // Get active students in this class
  const classStudents = state.students.filter(s => s.currentGrade === grade && s.status === "Active");

  if (classStudents.length === 0) {
    headerRow.innerHTML = `<th>Rank</th><th>ID</th><th>Name</th><th>Total</th><th>Average</th><th>Actions</th>`;
    tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4">No active students registered in Grade ${grade}.</td></tr>`;
    document.getElementById("enter-marks-btn").setAttribute("disabled", "disabled");
    document.getElementById("class-stats-panel").className = "class-stats-panel empty";
    document.getElementById("class-stats-panel").innerHTML = `<p class="placeholder-text">No active students in this grade.</p>`;
    return;
  }

  // Enable bulk entering
  document.getElementById("enter-marks-btn").removeAttribute("disabled");

  // Determine subjects for this grade class
  // Since grade 10/11 might have different bucket choices, we determine a union of subjects to display in table, or just show student totals.
  // For columns, we show the standard subjects list. For Grade 6-9, 12, 13 it's fixed. For 10/11 we show "Main Subjects + Buckets"
  let subjectsToColumn = [];
  if (grade === "6" || grade === "7" || grade === "8" || grade === "9") {
    const set = new Set(state.subjects["6-9"] || []);
    classStudents.forEach(student => {
      getSubjectsForStudent(student).forEach(subject => set.add(subject));
    });
    subjectsToColumn = Array.from(set);
  } else if (grade === "10" || grade === "11") {
    const set = new Set(state.subjects["10-11-main"] || []);
    classStudents.forEach(student => {
      getSubjectsForStudent(student).forEach(subject => set.add(subject));
    });
    subjectsToColumn = Array.from(set);
  } else if (grade.includes("Art")) {
    const set = new Set(state.subjects["12-13-Art"] || []);
    classStudents.forEach(student => {
      getSubjectsForStudent(student).forEach(subject => set.add(subject));
    });
    subjectsToColumn = Array.from(set);
  } else if (grade.includes("Commerce")) {
    const set = new Set(state.subjects["12-13-Commerce"] || []);
    classStudents.forEach(student => {
      getSubjectsForStudent(student).forEach(subject => set.add(subject));
    });
    subjectsToColumn = Array.from(set);
  }

  // Dynamic Header
  let headerHtml = `<th>Rank</th><th>Admission ID</th><th>Student Name</th>`;
  subjectsToColumn.forEach(sub => {
    headerHtml += `<th title="${sub}">${sub.length > 12 ? sub.substring(0, 10) + '..' : sub}</th>`;
  });
  headerHtml += `<th>Total</th><th>Average</th><th>Actions</th>`;
  headerRow.innerHTML = headerHtml;

  // Retrieve marks and calculate rankings
  const rankedData = classStudents.map(student => {
    const record = state.marks.find(m => m.studentId === student.id && m.academicYear === year && m.term === term);
    return {
      student,
      record: record || null,
      total: record ? record.total : -1,
      average: record ? record.average : -1
    };
  });

  // Sort by average descending. Put un-graded at bottom
  rankedData.sort((a, b) => b.average - a.average);

  // Render Rows
  tbody.innerHTML = "";
  
  let rankIndex = 1;
  let averagesSum = 0;
  let gradedCount = 0;
  let highestAvg = 0;
  let lowestAvg = 100;

  rankedData.forEach((item) => {
    const student = item.student;
    const hasMarks = item.record !== null;
    let rankDisplay = "-";

    if (hasMarks) {
      rankDisplay = rankIndex++;
      gradedCount++;
      averagesSum += item.average;
      if (item.average > highestAvg) highestAvg = item.average;
      if (item.average < lowestAvg) lowestAvg = item.average;
    }

    const tr = document.createElement("tr");
    let colsHtml = `
      <td><strong>${rankDisplay}</strong></td>
      <td>${student.id}</td>
      <td>${student.fullName}</td>
    `;

    subjectsToColumn.forEach(sub => {
      let markVal = "-";
      if (hasMarks && item.record.marks[sub] !== undefined) {
        markVal = item.record.marks[sub];
      } else if (hasMarks) {
        markVal = "N/A"; // Student did not offer this subject (optional bucket)
      }
      colsHtml += `<td class="text-center">${markVal}</td>`;
    });

    colsHtml += `
      <td><strong>${hasMarks ? item.total : "-"}</strong></td>
      <td><strong>${hasMarks ? item.average.toFixed(2) + "%" : "-"}</strong></td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="openSingleMarksEntry('${student.id}', ${year}, '${term}')">
          Enter Marks
        </button>
      </td>
    `;
    tr.innerHTML = colsHtml;
    tbody.appendChild(tr);
  });

  // Render Stats summary card
  const statsPanel = document.getElementById("class-stats-panel");
  statsPanel.className = "class-stats-panel";
  
  if (gradedCount > 0) {
    const classAvg = averagesSum / gradedCount;
    statsPanel.innerHTML = `
      <div class="class-stat-row">
        <span class="class-stat-label">Students Graded:</span>
        <span class="class-stat-value">${gradedCount} / ${classStudents.length}</span>
      </div>
      <div class="class-stat-row">
        <span class="class-stat-label">Class Average:</span>
        <span class="class-stat-value gold">${classAvg.toFixed(2)}%</span>
      </div>
      <div class="class-stat-row">
        <span class="class-stat-label">Highest Average:</span>
        <span class="class-stat-value green">${highestAvg.toFixed(2)}%</span>
      </div>
      <div class="class-stat-row">
        <span class="class-stat-label">Lowest Average:</span>
        <span class="class-stat-value">${lowestAvg.toFixed(2)}%</span>
      </div>
    `;
  } else {
    statsPanel.innerHTML = `
      <div class="class-stat-row">
        <span class="class-stat-label">Students Registered:</span>
        <span class="class-stat-value">${classStudents.length}</span>
      </div>
      <p class="text-center text-muted" style="font-size:0.9rem;">No grades recorded for this term yet.</p>
    `;
  }
}

// Single student marks modal
let currentMarksContext = null; // Track {studentId, year, term}

function openSingleMarksEntry(studentId, year, term) {
  const student = state.students.find(s => s.id === studentId);
  if (!student) return;

  currentMarksContext = { studentId, year, term };

  document.getElementById("marks-student-id").value = student.id;
  document.getElementById("marks-meta-name").innerText = student.fullName;
  document.getElementById("marks-meta-id").innerText = student.id;
  document.getElementById("marks-meta-grade").innerText = "Grade " + student.currentGrade;
  document.getElementById("marks-meta-term").innerText = `${year} - ${term}`;

  // Show/hide subject-selection button for Grade 6-9, Grades 10/11 and A/L streams
  const bucketBtn = document.getElementById("marks-edit-buckets-btn");
  const isJunior = (student.currentGrade === "6" || student.currentGrade === "7" || student.currentGrade === "8" || student.currentGrade === "9");
  const isGrade10or11 = (student.currentGrade === "10" || student.currentGrade === "11");
  const isALStream = (student.currentGrade === "12 Art" || student.currentGrade === "13 Art" || student.currentGrade === "12 Commerce" || student.currentGrade === "13 Commerce");
  if (isJunior) {
    bucketBtn.classList.remove("hidden");
    bucketBtn.innerText = "🎨 Select Aesthetic Subject";
  } else if (isGrade10or11 || isALStream) {
    bucketBtn.classList.remove("hidden");
    bucketBtn.innerText = isGrade10or11 ? "🪣 Change Bucket Subjects" : "📝 Select Stream Subjects";
  } else {
    bucketBtn.classList.add("hidden");
  }

  // Get active subjects
  const subjects = getSubjectsForStudent(student);
  
  // Load existing values if present
  const record = state.marks.find(m => m.studentId === student.id && m.academicYear === year && m.term === term);
  const existingMarks = record ? record.marks : {};

  // Build inputs grid
  const grid = document.getElementById("subjects-input-grid");
  grid.innerHTML = "";

  subjects.forEach(sub => {
    const val = existingMarks[sub] !== undefined ? existingMarks[sub] : "";
    const div = document.createElement("div");
    div.className = "form-group";
    div.innerHTML = `
      <label>${sub}</label>
      <input type="number" class="form-control subject-mark-input" data-subject="${sub}" min="0" max="100" required value="${val}" placeholder="0 - 100">
    `;
    grid.appendChild(div);
  });

  // Calculate live sum
  const inputs = grid.querySelectorAll(".subject-mark-input");
  inputs.forEach(input => {
    input.addEventListener("input", calculateLiveSummary);
  });

  calculateLiveSummary();
  showModal("marks-entry-modal");

  // If Grade 10/11 and no bucket subjects selected yet, auto-open bucket selector
  if (isGrade10or11 && (!student.bucketSubjects || student.bucketSubjects.length === 0)) {
    openBucketSelection();
  }
}

function calculateLiveSummary() {
  const inputs = document.querySelectorAll(".subject-mark-input");
  let total = 0;
  let count = 0;

  inputs.forEach(input => {
    const val = parseFloat(input.value);
    if (!isNaN(val)) {
      total += val;
      count++;
    }
  });

  const avg = count > 0 ? (total / count) : 0;
  document.getElementById("marks-sum-total").innerText = total;
  document.getElementById("marks-sum-average").innerText = avg.toFixed(2) + "%";
}

function handleMarksSaving(e) {
  e.preventDefault();
  
  const studentId = document.getElementById("marks-student-id").value;
  const filterYear = parseInt(document.getElementById("marks-filter-year").value);
  const filterTerm = document.getElementById("marks-filter-term").value;

  const inputs = document.querySelectorAll(".subject-mark-input");
  const marks = {};
  let total = 0;
  let count = 0;

  inputs.forEach(input => {
    const sub = input.getAttribute("data-subject");
    const val = parseInt(input.value);
    marks[sub] = val;
    total += val;
    count++;
  });

  const average = count > 0 ? (total / count) : 0;

  // Check if record exists
  const existingIdx = state.marks.findIndex(m => m.studentId === studentId && m.academicYear === filterYear && m.term === filterTerm);

  const record = { studentId, academicYear: filterYear, term: filterTerm, marks, total, average };

  if (existingIdx !== -1) {
    state.marks[existingIdx] = record;
  } else {
    state.marks.push(record);
  }

  saveState();
  closeModal("marks-entry-modal");
  loadClassRankings();
}

// Bulk entries (Bonus Premium Feature)
function openClassBulkMarksEntry(grade, year, term) {
  const classStudents = state.students.filter(s => s.currentGrade === grade && s.status === "Active");
  if (classStudents.length === 0) return;
  
  // Prompt to enter first student
  openSingleMarksEntry(classStudents[0].id, year, term);
}

// ==========================================
// BUCKET SUBJECT SELECTION (for Grade 10/11 marks)
// ==========================================

function openBucketSelection() {
  if (!currentMarksContext) return;

  const student = state.students.find(s => s.id === currentMarksContext.studentId);
  if (!student) return;

  const optionsGrid = document.getElementById("subject-selection-options-grid");
  const title = document.getElementById("subject-selection-title");
  const description = document.getElementById("subject-selection-description");
  optionsGrid.innerHTML = "";

  const isJunior = (student.currentGrade === "6" || student.currentGrade === "7" || student.currentGrade === "8" || student.currentGrade === "9");
  const isGrade10or11 = (student.currentGrade === "10" || student.currentGrade === "11");
  const isALStream = (student.currentGrade === "12 Art" || student.currentGrade === "13 Art" || student.currentGrade === "12 Commerce" || student.currentGrade === "13 Commerce");

  if (isJunior) {
    title.innerText = "Select Aesthetic Subject";
    description.innerText = "Choose the aesthetic subject for this student. It will be used in the marks entry form.";

    const aestheticOptions = ["Art", "Music", "Dancing"];
    const wrapper = document.createElement("div");
    wrapper.className = "form-group";
    const label = document.createElement("label");
    label.setAttribute("for", "marks-subject-select-0");
    label.innerText = "Aesthetic Subject";
    const select = document.createElement("select");
    select.id = "marks-subject-select-0";
    select.className = "form-control";
    aestheticOptions.forEach((opt) => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      if (student.aestheticSubject === opt) option.selected = true;
      select.appendChild(option);
    });
    if (!student.aestheticSubject) {
      select.value = aestheticOptions[0];
    }
    wrapper.appendChild(label);
    wrapper.appendChild(select);
    optionsGrid.appendChild(wrapper);
  } else if (isGrade10or11) {
    title.innerText = "Select Bucket Subjects";
    description.innerText = "Choose one subject from each bucket group. These subjects will be added to the marks entry form.";

    [
      { label: "Bucket 1 (Group I)", values: state.subjects.buckets["1"] || [], saved: student.bucketSubjects?.[0] || "" },
      { label: "Bucket 2 (Group II)", values: state.subjects.buckets["2"] || [], saved: student.bucketSubjects?.[1] || "" },
      { label: "Bucket 3 (Group III)", values: state.subjects.buckets["3"] || [], saved: student.bucketSubjects?.[2] || "" }
    ].forEach((group, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "form-group";

      const label = document.createElement("label");
      label.setAttribute("for", `marks-subject-select-${index}`);
      label.innerText = group.label;

      const select = document.createElement("select");
      select.id = `marks-subject-select-${index}`;
      select.className = "form-control";

      group.values.forEach((opt) => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        if (group.saved && opt === group.saved) {
          option.selected = true;
        }
        select.appendChild(option);
      });

      if (!group.saved && group.values.length > 0) {
        select.value = group.values[0];
      }

      wrapper.appendChild(label);
      wrapper.appendChild(select);
      optionsGrid.appendChild(wrapper);
    });
  } else if (isALStream) {
    title.innerText = "Select A/L Subjects";
    description.innerText = "Choose one main subject and up to three optional subjects for this student.";

    const subjectOptions = (student.currentGrade.includes("Art") ? state.subjects["12-13-Art"] : state.subjects["12-13-Commerce"]) || [];
    const availableOptionalOptions = subjectOptions.filter((subject) => subject !== "English");
    const mainSubject = student.mainSubject || "English";
    const optionalSubjects = Array.isArray(student.streamSubjects) ? student.streamSubjects.filter(Boolean) : [];

    const mainWrapper = document.createElement("div");
    mainWrapper.className = "form-group";
    const mainLabel = document.createElement("label");
    mainLabel.setAttribute("for", "marks-main-subject-select");
    mainLabel.innerText = "Main Subject";
    const mainSelect = document.createElement("select");
    mainSelect.id = "marks-main-subject-select";
    mainSelect.className = "form-control";
    subjectOptions.forEach((opt) => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      if (opt === mainSubject) option.selected = true;
      mainSelect.appendChild(option);
    });
    mainWrapper.appendChild(mainLabel);
    mainWrapper.appendChild(mainSelect);
    optionsGrid.appendChild(mainWrapper);

    [0, 1, 2].forEach((index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "form-group";
      const label = document.createElement("label");
      label.setAttribute("for", `marks-optional-subject-select-${index}`);
      label.innerText = `Optional Subject ${index + 1}`;
      const select = document.createElement("select");
      select.id = `marks-optional-subject-select-${index}`;
      select.className = "form-control marks-optional-subject-select";
      const emptyOption = document.createElement("option");
      emptyOption.value = "";
      emptyOption.textContent = "-- Select --";
      select.appendChild(emptyOption);
      availableOptionalOptions.forEach((opt) => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        if (opt === optionalSubjects[index]) {
          option.selected = true;
        }
        select.appendChild(option);
      });
      wrapper.appendChild(label);
      wrapper.appendChild(select);
      optionsGrid.appendChild(wrapper);
    });
  }

  showModal("bucket-selection-modal");
}

function applyBucketSelection() {
  if (!currentMarksContext) return;

  const student = state.students.find(s => s.id === currentMarksContext.studentId);
  if (!student) return;

  if (student.currentGrade === "6" || student.currentGrade === "7" || student.currentGrade === "8" || student.currentGrade === "9") {
    const select = document.getElementById("marks-subject-select-0");
    student.aestheticSubject = select ? select.value : "Art";
  } else if (student.currentGrade === "10" || student.currentGrade === "11") {
    const selects = Array.from(document.querySelectorAll("#subject-selection-options-grid select"));
    const selectedValues = selects.map((select) => select.value).filter(Boolean);
    student.bucketSubjects = selectedValues;
  } else if (student.currentGrade === "12 Art" || student.currentGrade === "13 Art" || student.currentGrade === "12 Commerce" || student.currentGrade === "13 Commerce") {
    const mainSubject = document.getElementById("marks-main-subject-select");
    const optionalSelects = Array.from(document.querySelectorAll(".marks-optional-subject-select"));
    const selectedOptionalValues = Array.from(new Set(optionalSelects.map((select) => select.value).filter(Boolean)));
    student.mainSubject = mainSubject ? mainSubject.value : "English";
    student.streamSubjects = selectedOptionalValues;
  }

  saveState();
  closeModal("bucket-selection-modal");
  openSingleMarksEntry(currentMarksContext.studentId, currentMarksContext.year, currentMarksContext.term);
}

// ==========================================
// 11. PROMOTION CENTER RULES
// ==========================================

const GRADE_ORDER = ["6", "7", "8", "9", "10", "11", "12 Art", "12 Commerce", "13 Art", "13 Commerce"];

function updatePromotionTargetDisplay() {
  const srcGrade = document.getElementById("promotion-source-grade").value;
  const targetBadge = document.getElementById("promotion-target-display");
  
  if (srcGrade === "11") {
    targetBadge.innerText = "Grade 12 (Art or Commerce)";
    targetBadge.style.background = "rgba(139, 92, 246, 0.15)";
    targetBadge.style.color = "var(--accent)";
  } else if (srcGrade === "13 Art" || srcGrade === "13 Commerce") {
    targetBadge.innerText = "Graduated (Alumni)";
    targetBadge.style.background = "rgba(16, 185, 129, 0.15)";
    targetBadge.style.color = "var(--success)";
  } else {
    // Normal level shifts
    const idx = GRADE_ORDER.indexOf(srcGrade);
    if (idx !== -1 && idx < GRADE_ORDER.length - 1) {
      const targetGrade = GRADE_ORDER[idx + 1];
      targetBadge.innerText = "Grade " + targetGrade;
      targetBadge.style.background = "rgba(217, 119, 6, 0.15)";
      targetBadge.style.color = "var(--secondary)";
    } else {
      targetBadge.innerText = "-";
    }
  }
}

function loadPromotionList() {
  const srcGrade = document.getElementById("promotion-source-grade").value;
  const tbody = document.getElementById("promo-list-body");
  
  const eligible = state.students.filter(s => s.currentGrade === srcGrade && s.status === "Active");
  
  tbody.innerHTML = "";

  if (eligible.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center py-4">No active students in Grade ${srcGrade} eligible for promotion.</td></tr>`;
    document.getElementById("execute-promotion-btn").setAttribute("disabled", "disabled");
    return;
  }

  document.getElementById("execute-promotion-btn").removeAttribute("disabled");

  eligible.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="checkbox" class="promo-checkbox" value="${s.id}" checked></td>
      <td><strong>${s.id}</strong></td>
      <td>${s.fullName}</td>
      <td>Grade ${s.currentGrade}</td>
      <td>Will be promoted to ${srcGrade === "11" ? "Grade 12 A/L stream" : srcGrade.startsWith("13") ? "Graduated Status" : "Grade " + GRADE_ORDER[GRADE_ORDER.indexOf(srcGrade)+1]}</td>
    `;
    tbody.appendChild(tr);
  });
}

function toggleAllPromoCheckboxes(checked) {
  const boxes = document.querySelectorAll(".promo-checkbox");
  boxes.forEach(box => box.checked = checked);
}

// Execute Promotions
let pendingPromotionsList = []; // Holds temp lists for stream allocations

function handleExecutePromotion() {
  const checkboxes = document.querySelectorAll(".promo-checkbox:checked");
  const selectedIds = Array.from(checkboxes).map(box => box.value);

  if (selectedIds.length === 0) {
    alert("Please select at least one student to promote.");
    return;
  }

  const srcGrade = document.getElementById("promotion-source-grade").value;
  
  if (srcGrade === "11") {
    // If Grade 11, open Stream Selector modal
    pendingPromotionsList = selectedIds;
    openStreamSelectorModal();
  } else {
    // Direct Promotion
    if (confirm(`Are you sure you want to promote ${selectedIds.length} students from Grade ${srcGrade}?`)) {
      promoteDirect(selectedIds, srcGrade);
    }
  }
}

function promoteDirect(studentIds, srcGrade) {
  studentIds.forEach(id => {
    const s = state.students.find(x => x.id === id);
    if (s) {
      if (srcGrade.startsWith("13")) {
        s.currentGrade = "Graduated";
        s.status = "Graduated";
      } else {
        const nextGradeIdx = GRADE_ORDER.indexOf(srcGrade) + 1;
        s.currentGrade = GRADE_ORDER[nextGradeIdx];
      }
    }
  });

  saveState();
  alert("Selected students successfully promoted!");
  loadPromotionList();
  renderDashboardStats();
}

function openStreamSelectorModal() {
  const container = document.getElementById("student-stream-picker-list");
  container.innerHTML = "";

  pendingPromotionsList.forEach(id => {
    const student = state.students.find(x => x.id === id);
    if (student) {
      const div = document.createElement("div");
      div.className = "stream-picker-row";
      div.innerHTML = `
        <span><strong>${student.id}</strong> - ${student.fullName}</span>
        <select class="form-control stream-select-input" data-student-id="${student.id}" style="width: 160px;">
          <option value="12 Art">12 Art</option>
          <option value="12 Commerce">12 Commerce</option>
        </select>
      `;
      container.appendChild(div);
    }
  });

  showModal("stream-selection-modal");
}

function handleConfirmStreamPromotion() {
  const rows = document.querySelectorAll(".stream-select-input");
  
  rows.forEach(select => {
    const id = select.getAttribute("data-student-id");
    const stream = select.value;
    const s = state.students.find(x => x.id === id);
    if (s) {
      s.currentGrade = stream;
      // Clear O/L bucket selections if moving to A/L streams
      delete s.bucketSubjects;
    }
  });

  saveState();
  closeModal("stream-selection-modal");
  alert("Selected Grade 11 students promoted to Grade 12 streams!");
  loadPromotionList();
  renderDashboardStats();
}

// ==========================================
// 12. DETAILED PROFILE / REPORT CARD ENGINE
// ==========================================

function viewStudentProfile(studentId) {
  const student = state.students.find(s => s.id === studentId);
  if (!student) return;

  const content = document.getElementById("printable-profile-content");
  
  // Calculate term cards
  const records = state.marks.filter(m => m.studentId === student.id);
  
  let reportsHtml = "";
  
  if (records.length === 0) {
    reportsHtml = `<div class="no-data-placeholder"><p>No academic term reports recorded for this student.</p></div>`;
  } else {
    records.sort((a, b) => b.academicYear - a.academicYear || b.term.localeCompare(a.term));
    
    records.forEach(rec => {
      // Find rankings for that term
      const classMates = state.students.filter(s => s.currentGrade === student.currentGrade && s.status === "Active");
      
      const ranks = classMates.map(cm => {
        const cmRecord = state.marks.find(m => m.studentId === cm.id && m.academicYear === rec.academicYear && m.term === rec.term);
        return {
          id: cm.id,
          avg: cmRecord ? cmRecord.average : -1
        };
      }).sort((a, b) => b.avg - a.avg);

      const rankIndex = ranks.findIndex(r => r.id === student.id) + 1;
      
      reportsHtml += `
        <div class="report-card-section mt-4" data-year="${rec.academicYear}" data-term="${rec.term}">
          <div class="report-header-row">
            <h3>Academic Year: ${rec.academicYear} | ${rec.term}</h3>
            <span><strong>Rank:</strong> ${rankIndex > 0 ? rankIndex : '-'} / ${classMates.length}</span>
          </div>
          <table class="report-card-table">
            <thead>
              <tr>
                <th>Subject Name</th>
                <th width="150" class="text-center">Marks Obtained</th>
              </tr>
            </thead>
            <tbody>
              ${Object.entries(rec.marks).map(([sub, mark]) => `
                <tr>
                  <td>${sub}</td>
                  <td class="text-center font-bold">${mark}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="report-summary-footer">
            <div class="report-summary-item">
              <span class="report-summary-label">Total Marks</span>
              <span class="report-summary-val">${rec.total}</span>
            </div>
            <div class="report-summary-item">
              <span class="report-summary-label">Term Average</span>
              <span class="report-summary-val">${rec.average.toFixed(2)}%</span>
            </div>
            <div class="report-summary-item">
              <span class="report-summary-label">Status</span>
              <span class="report-summary-val" style="color: ${rec.average >= 50 ? 'var(--success)' : 'var(--danger)'};">${rec.average >= 50 ? 'PASS' : 'FAIL'}</span>
            </div>
          </div>
        </div>
      `;
    });
  }

  // Get unique academic years for filtering options
  const uniqueYears = Array.from(new Set(records.map(r => r.academicYear))).sort((a, b) => b - a);

  content.innerHTML = `
    <div class="profile-container">
      <div class="profile-main-meta">
        <div class="school-badge-placeholder">
          <svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:white;"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>
        </div>
        <div class="profile-school-details">
          <h1>SRI RAHULA COLLEGE</h1>
          <h2>Student Academic Transcript Report</h2>
          <p>Sri Rahula College Road, Sri Lanka</p>
        </div>
      </div>

      <div class="profile-grid-details">
        <div class="meta-item">
          <span class="meta-label">Full Name</span>
          <span class="meta-value">${student.fullName}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Admission Number</span>
          <span class="meta-value">${student.id}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Grade / Stream</span>
          <span class="meta-value">${student.currentGrade === "Graduated" ? "Alumni" : "Grade " + student.currentGrade}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Date of Birth</span>
          <span class="meta-value">${student.dob}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Home Address</span>
          <span class="meta-value">${student.address}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Guardian's Name</span>
          <span class="meta-value">${student.guardianName}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Guardian Contact</span>
          <span class="meta-value">${student.guardianContact}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Date of Admission</span>
          <span class="meta-value">${student.admissionDate}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Current Status</span>
          <span class="meta-value">${student.status} ${student.status === 'Left' ? `(On ${student.leavingDate})` : ''}</span>
        </div>
      </div>

      <div class="profile-academic-history">
        <div class="profile-history-header">
          <h2 style="font-size: 1.25rem;">Academic Reports Summary</h2>
          
          <div class="profile-filters-row print-hidden" style="display: flex; gap: 1rem;">
            <div class="form-group-inline" style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem;">
              <label for="profile-filter-year">Year:</label>
              <select id="profile-filter-year" class="filter-select" style="padding: 0.35rem 0.5rem; font-size: 0.85rem; width: auto; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
                <option value="all">All Years</option>
                ${uniqueYears.map(y => `<option value="${y}">${y}</option>`).join('')}
              </select>
            </div>
            <div class="form-group-inline" style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem;">
              <label for="profile-filter-term">Term:</label>
              <select id="profile-filter-term" class="filter-select" style="padding: 0.35rem 0.5rem; font-size: 0.85rem; width: auto; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
                <option value="all">All Terms</option>
                <option value="1st Term">1st Term</option>
                <option value="2nd Term">2nd Term</option>
                <option value="3rd Term">3rd Term</option>
              </select>
            </div>
          </div>
        </div>
        
        <div id="profile-reports-nodata" class="no-data-placeholder hidden" style="padding: 2rem; text-align: center; color: var(--text-muted);">
          <p>No academic reports match the selected filters.</p>
        </div>

        <div id="profile-reports-container">
          ${reportsHtml}
        </div>
      </div>
    </div>
  `;

  // Bind filtering logic
  const yearSelect = document.getElementById("profile-filter-year");
  const termSelect = document.getElementById("profile-filter-term");

  if (yearSelect && termSelect) {
    const filterFn = () => {
      const selectedYear = yearSelect.value;
      const selectedTerm = termSelect.value;
      
      const cards = content.querySelectorAll(".report-card-section");
      let visibleCount = 0;
      
      cards.forEach(card => {
        const cardYear = card.getAttribute("data-year");
        const cardTerm = card.getAttribute("data-term");
        
        const matchYear = (selectedYear === "all" || cardYear === selectedYear);
        const matchTerm = (selectedTerm === "all" || cardTerm === selectedTerm);
        
        if (matchYear && matchTerm) {
          card.classList.remove("hidden");
          visibleCount++;
        } else {
          card.classList.add("hidden");
        }
      });
      
      const noData = document.getElementById("profile-reports-nodata");
      if (visibleCount === 0) {
        noData.classList.remove("hidden");
      } else {
        noData.classList.add("hidden");
      }
    };

    yearSelect.addEventListener("change", filterFn);
    termSelect.addEventListener("change", filterFn);
  }

  showModal("profile-modal");
}

// ==========================================
// 13. POPUPS DISPLAY HELPERS
// ==========================================

function showModal(modalId) {
  document.getElementById(modalId).classList.add("active");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active");
  
  // Clean up if registration form
  if (modalId === "register-modal") {
    document.getElementById("student-reg-form").reset();
    document.getElementById("student-edit-id").value = "";
    document.getElementById("modal-title").innerText = "Register New Student";
    document.getElementById("leaving-date-wrapper").classList.add("hidden");
    document.getElementById("reg-buckets-row").classList.add("hidden");
    // Hide status wrapper for new registrations
    document.getElementById("reg-status-wrapper").classList.add("hidden");
    document.getElementById("reg-status").value = "Active";
    // Re-enable admission ID field
    document.getElementById("reg-admission-id").disabled = false;
  }
}
