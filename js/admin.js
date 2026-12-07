function initAdminAuthGuard() {
  const user = HospitalStore.getCurrentAdmin();
  const adminContainer = document.getElementById("adminDashboardWrapper");
  const loginSection = document.getElementById("adminLoginSection");
  if (!adminContainer || !loginSection) return;

  if (user) {
    document.getElementById("adminEmailDisplay").textContent = user.email;
    loginSection.classList.add("d-none");
    adminContainer.classList.remove("d-none");
    loadAdminDashboardData();
  } else {
    adminContainer.classList.add("d-none");
    loginSection.classList.remove("d-none");
  }
}

async function loadAdminDashboardData() {
  const [appointments, services, doctors, articles, consultations, departments] = await Promise.all([
    HospitalStore.getAppointments(),
    HospitalStore.getServices(),
    HospitalStore.getDoctors(),
    HospitalStore.getArticles(),
    HospitalStore.getConsultations(),
    HospitalStore.getDepartments()
  ]);

  document.getElementById("statPendingAppointments").textContent = appointments.filter((a) => a.status === "PENDING").length;
  document.getElementById("statConfirmedAppointments").textContent = appointments.filter((a) => a.status === "CONFIRMED").length;
  document.getElementById("statTotalDoctors").textContent = doctors.length;
  document.getElementById("statTotalSpecialties").textContent = SPECIALTY_TECHNIQUES_25.length;

  [document.getElementById("newServiceDept"), document.getElementById("newDoctorDept")].forEach((sel) => {
    if (sel) sel.innerHTML = departments.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
  });

  renderAdminAppointments(appointments);
  renderAdminDoctors(doctors);
  renderAdminConsultations(consultations);
  renderAdminServices(services);
  renderAdminArticles(articles);
}

function renderAdminAppointments(appointments) {
  const tbody = document.getElementById("adminAppointmentsTableBody");
  if (!tbody) return;

  const statusFilter = document.getElementById("filterApptStatus")?.value || "ALL";
  const dateFilter = document.getElementById("filterApptDate")?.value || "";

  const filtered = appointments.filter((a) => {
    const matchStatus = statusFilter === "ALL" || a.status === statusFilter;
    const matchDate = !dateFilter || a.appointment_date === dateFilter;
    return matchStatus && matchDate;
  });

  const badgeMap = {
    PENDING: `<span class="badge bg-warning text-dark">Chờ xác nhận</span>`,
    CONFIRMED: `<span class="badge bg-success">Đã xác nhận</span>`,
    COMPLETED: `<span class="badge bg-primary">Hoàn thành</span>`,
    CANCELLED: `<span class="badge bg-danger">Đã hủy</span>`
  };

  tbody.innerHTML = filtered
    .map(
      (a) => `
      <tr>
        <td><span class="fw-bold font-monospace text-primary">${a.id}</span><br><small class="text-muted">${a.visit_type}</small></td>
        <td><div class="fw-semibold">${a.patient_name}</div><small class="text-muted">${a.phone} • ${a.gender} (${a.birth_year})</small></td>
        <td><div class="fw-semibold">${a.specialty_name}</div><small class="text-muted">${a.doctor_name}</small></td>
        <td><span class="fw-bold">${a.time_slot}</span><br><small class="text-muted">${a.appointment_date}</small></td>
        <td>${badgeMap[a.status] || a.status}</td>
        <td class="text-end text-nowrap">
          ${a.status === "PENDING" ? `<button class="btn btn-sm btn-success me-1" onclick="changeApptStatus('${a.id}', 'CONFIRMED')">Xác nhận</button>` : ""}
          ${a.status === "CONFIRMED" ? `<button class="btn btn-sm btn-primary me-1" onclick="changeApptStatus('${a.id}', 'COMPLETED')">Hoàn thành</button>` : ""}
          ${a.status === "PENDING" || a.status === "CONFIRMED" ? `<button class="btn btn-sm btn-outline-danger" onclick="changeApptStatus('${a.id}', 'CANCELLED')">Hủy lịch</button>` : ""}
        </td>
      </tr>
    `
    )
    .join("");
}

async function changeApptStatus(id, status) {
  await HospitalStore.updateAppointmentStatus(id, status);
  loadAdminDashboardData();
}

function renderAdminDoctors(doctors) {
  const tbody = document.getElementById("adminDoctorsTableBody");
  if (!tbody) return;
  tbody.innerHTML = doctors
    .map(
      (d) => `
      <tr>
        <td class="fw-bold">${d.degree} ${d.full_name}</td>
        <td>${HospitalStore.getDepartmentName(d.department_id)}</td>
        <td>${d.position || "Bác sĩ điều trị"}</td>
        <td class="small">${d.schedule}</td>
        <td class="text-end text-nowrap">
          <button class="btn btn-sm btn-outline-primary me-1" onclick="openEditDoctorModal('${d.id}')"><i class="bi bi-pencil-square"></i> Sửa</button>
          <button class="btn btn-sm btn-outline-danger" onclick="handleDeleteDoctor('${d.id}')"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `
    )
    .join("");
}

async function openEditDoctorModal(id) {
  const doctors = await HospitalStore.getDoctors();
  const doc = doctors.find((d) => d.id === id);
  if (!doc) return;
  document.getElementById("editDoctorId").value = doc.id;
  document.getElementById("editDoctorName").value = `${doc.degree}. ${doc.full_name}`;
  document.getElementById("editDoctorPosition").value = doc.position || "";
  document.getElementById("editDoctorSchedule").value = doc.schedule || "";
  document.getElementById("editDoctorAvatar").value = doc.avatar || "";
  new bootstrap.Modal(document.getElementById("editDoctorModal")).show();
}

async function handleDeleteDoctor(id) {
  if (!confirm("Xóa hồ sơ bác sĩ này?")) return;
  await HospitalStore.deleteDoctor(id);
  loadAdminDashboardData();
}

function renderAdminConsultations(consultations) {
  const tbody = document.getElementById("adminQaTableBody");
  if (!tbody) return;
  tbody.innerHTML = consultations
    .map(
      (item) => `
      <tr>
        <td><span class="fw-bold">${item.id}</span></td>
        <td><div class="fw-semibold">${item.patient_name}</div><small class="text-muted">${item.phone}</small></td>
        <td><div class="small fw-semibold">${item.question}</div>${item.answer ? `<div class="small text-success"><em>Trả lời: ${item.answer}</em></div>` : ""}</td>
        <td>${item.status === "PENDING" ? '<span class="badge bg-warning text-dark">Chờ duyệt</span>' : '<span class="badge bg-success">Đã công khai</span>'}</td>
        <td class="text-end text-nowrap">
          <button class="btn btn-sm btn-primary me-1" onclick="openReplyModal('${item.id}')">Trả lời</button>
          <button class="btn btn-sm btn-outline-danger" onclick="handleDeleteQa('${item.id}')"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `
    )
    .join("");
}

async function openReplyModal(qaId) {
  const list = await HospitalStore.getConsultations();
  const item = list.find((c) => c.id === qaId);
  if (!item) return;
  document.getElementById("replyQaId").value = item.id;
  document.getElementById("replyPatientInfo").textContent = `${item.patient_name} (${item.phone})`;
  document.getElementById("replyQuestionText").textContent = item.question;
  document.getElementById("replyAnswerInput").value = item.answer || "";
  new bootstrap.Modal(document.getElementById("replyQaModal")).show();
}

async function handleDeleteQa(id) {
  await HospitalStore.deleteConsultation(id);
  loadAdminDashboardData();
}

function renderAdminServices(services) {
  const tbody = document.getElementById("adminServicesTableBody");
  if (!tbody) return;
  tbody.innerHTML = services
    .map(
      (s) => `
      <tr>
        <td><span class="badge bg-primary-subtle text-primary">${s.service_code}</span></td>
        <td class="fw-semibold">${s.service_name}</td>
        <td>${s.category}</td>
        <td class="text-end">${Number(s.price_standard).toLocaleString("vi-VN")} đ</td>
        <td class="text-end text-success fw-bold">${Number(s.price_bhyt).toLocaleString("vi-VN")} đ</td>
        <td class="text-end"><button class="btn btn-sm btn-outline-danger" onclick="HospitalStore.deleteService('${s.id}').then(loadAdminDashboardData)"><i class="bi bi-trash"></i></button></td>
      </tr>
    `
    )
    .join("");
}

function renderAdminArticles(articles) {
  const tbody = document.getElementById("adminArticlesTableBody");
  if (!tbody) return;
  tbody.innerHTML = articles
    .map(
      (a) => `
      <tr>
        <td class="fw-semibold">${a.title}</td>
        <td><span class="badge bg-info-subtle text-dark">${a.category}</span></td>
        <td>${a.published_at}</td>
        <td class="text-end"><button class="btn btn-sm btn-outline-danger" onclick="HospitalStore.deleteArticle('${a.id}').then(loadAdminDashboardData)"><i class="bi bi-trash"></i></button></td>
      </tr>
    `
    )
    .join("");
}

function switchAdminTab(tabId, btnEl) {
  document.querySelectorAll(".admin-tab-pane").forEach((el) => el.classList.add("d-none"));
  document.getElementById(tabId).classList.remove("d-none");
  document.querySelectorAll(".admin-nav-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {
  initAdminAuthGuard();

  document.getElementById("adminLoginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("adminEmailInput").value.trim();
    const pass = document.getElementById("adminPasswordInput").value.trim();
    const errBox = document.getElementById("adminLoginError");
    try {
      await HospitalStore.loginAdmin(email, pass);
      errBox.classList.add("d-none");
      initAdminAuthGuard();
    } catch (err) {
      errBox.textContent = err.message;
      errBox.classList.remove("d-none");
    }
  });

  document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
    await HospitalStore.logoutAdmin();
    initAdminAuthGuard();
  });

  document.getElementById("addDoctorForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    await HospitalStore.addDoctor({
      full_name: document.getElementById("newDoctorName").value.trim(),
      degree: document.getElementById("newDoctorDegree").value,
      position: document.getElementById("newDoctorPosition").value.trim(),
      department_id: document.getElementById("newDoctorDept").value,
      specialty: document.getElementById("newDoctorSpecialty").value.trim(),
      schedule: document.getElementById("newDoctorSchedule").value.trim(),
      gender: document.getElementById("newDoctorGender").value,
      avatar: document.getElementById("newDoctorAvatar").value.trim()
    });
    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById("addDoctorModal")).hide();
    loadAdminDashboardData();
  });

  document.getElementById("editDoctorForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("editDoctorId").value;
    await HospitalStore.updateDoctor(id, {
      position: document.getElementById("editDoctorPosition").value.trim(),
      schedule: document.getElementById("editDoctorSchedule").value.trim(),
      avatar: document.getElementById("editDoctorAvatar").value.trim()
    });
    bootstrap.Modal.getInstance(document.getElementById("editDoctorModal")).hide();
    loadAdminDashboardData();
  });

  document.getElementById("replyQaForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    await HospitalStore.answerConsultation(document.getElementById("replyQaId").value, document.getElementById("replyAnswerInput").value.trim());
    bootstrap.Modal.getInstance(document.getElementById("replyQaModal")).hide();
    loadAdminDashboardData();
  });

  document.getElementById("addServiceForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    await HospitalStore.addService({
      service_code: document.getElementById("newServiceCode").value.trim().toUpperCase(),
      service_name: document.getElementById("newServiceName").value.trim(),
      category: document.getElementById("newServiceCategory").value,
      department_id: document.getElementById("newServiceDept").value,
      price_standard: Number(document.getElementById("newServicePriceStd").value),
      price_bhyt: Number(document.getElementById("newServicePriceBhyt").value),
      note: document.getElementById("newServiceNote").value.trim()
    });
    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById("addServiceModal")).hide();
    loadAdminDashboardData();
  });

  document.getElementById("addArticleForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    await HospitalStore.addArticle({
      title: document.getElementById("newArticleTitle").value.trim(),
      category: document.getElementById("newArticleCategory").value,
      summary: document.getElementById("newArticleSummary").value.trim(),
      content: `<p>${document.getElementById("newArticleContent").value.trim()}</p>`
    });
    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById("addArticleModal")).hide();
    loadAdminDashboardData();
  });
});