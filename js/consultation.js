// =========================================================================
// HỎI ĐÁP TƯ VẤN SỨC KHỎE TRỰC TUYẾN & TRA CỨU MÃ PHIẾU
// =========================================================================

function maskPhoneNumber(phone) {
  if (!phone || phone.length < 7) return "***";
  return phone.slice(0, 3) + "****" + phone.slice(-3);
}

function showConsultationAlert(message, type) {
  const box = document.getElementById("consultationAlertBox");
  if (!box) return;
  box.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show rounded-3" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Đóng"></button>
    </div>
  `;
}

async function submitConsultationForm(event) {
  event.preventDefault();

  const patientName = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const departmentId = document.getElementById("departmentSelect").value;
  const question = document.getElementById("questionContent").value.trim();

  const phoneRegex = /^(0[3|5|7|8|9])[0-9]{8}$/;

  if (!patientName || !phoneRegex.test(phone) || question.length < 15) {
    showConsultationAlert(
      "<i class='bi bi-exclamation-triangle-fill me-2'></i>Vui lòng nhập đầy đủ họ tên, số điện thoại 10 số hợp lệ (VD: 0912345678) và nội dung câu hỏi tối thiểu 15 ký tự.",
      "danger"
    );
    return;
  }

  const created = await HospitalStore.addConsultation({
    patient_name: patientName,
    phone: phone,
    department_id: departmentId,
    question: question
  });

  showConsultationAlert(
    `<i class="bi bi-check-circle-fill me-2"></i><strong>Gửi câu hỏi thành công!</strong> Mã phiếu của bạn là: <span class="badge bg-dark fs-6">${created.id}</span>. Hãy lưu mã này để kiểm tra phản hồi của bác sĩ.`,
    "success"
  );

  event.target.reset();
  renderPublishedConsultations();
}

async function renderPublishedConsultations() {
  const listContainer = document.getElementById("publishedQaList");
  if (!listContainer) return;

  const filterSelect = document.getElementById("qaDeptFilter");
  const selectedDept = filterSelect ? filterSelect.value : "ALL";

  const allItems = await HospitalStore.getConsultations();
  const published = allItems.filter((item) => {
    const isPublished = item.status === "PUBLISHED";
    const matchDept = selectedDept === "ALL" || item.department_id === selectedDept;
    return isPublished && matchDept;
  });

  if (published.length === 0) {
    listContainer.innerHTML = `<div class="alert alert-light border">Chưa có câu hỏi giải đáp công khai trong chuyên khoa này.</div>`;
    return;
  }

  listContainer.innerHTML = published
    .map((item) => {
      const deptName = HospitalStore.getDepartmentName(item.department_id);
      return `
        <div class="medical-card p-4 mb-3">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
            <span class="badge bg-primary-subtle text-primary"><i class="bi bi-hospital me-1"></i>${deptName}</span>
            <small class="text-muted">Người gửi: <strong>${item.patient_name}</strong> (${maskPhoneNumber(item.phone)}) • ${item.created_at}</small>
          </div>
          <p class="fw-bold text-dark mb-3">
            <i class="bi bi-question-circle-fill text-primary me-1"></i> ${item.question}
          </p>
          <div class="p-3 rounded-3" style="background-color: #F0FDF4; border-left: 4px solid #009688;">
            <div class="fw-bold text-success mb-1">
              <i class="bi bi-patch-check-fill me-1"></i> Giải đáp từ Chuyên gia BVĐK Quốc tế An Lão:
            </div>
            <p class="mb-0 text-dark">${item.answer}</p>
          </div>
        </div>
      `;
    })
    .join("");
}

async function lookupTicketStatus() {
  const input = document.getElementById("ticketLookupInput");
  const resultBox = document.getElementById("ticketLookupResult");
  if (!input || !resultBox) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    resultBox.innerHTML = `<small class="text-danger">Vui lòng nhập mã phiếu (VD: ALQT0101) hoặc số điện thoại.</small>`;
    return;
  }

  const all = await HospitalStore.getConsultations();
  const found = all.find(
    (item) => item.id.toUpperCase() === code || item.phone === code
  );

  if (!found) {
    resultBox.innerHTML = `<div class="alert alert-warning py-2 px-3 mt-2 mb-0 small">Không tìm thấy phiếu tư vấn với mã <strong>${code}</strong>.</div>`;
    return;
  }

  const statusBadge =
    found.status === "PUBLISHED"
      ? `<span class="badge bg-success">Đã giải đáp</span>`
      : `<span class="badge bg-warning text-dark">Đang chờ bác sĩ phản hồi</span>`;

  resultBox.innerHTML = `
    <div class="p-3 mt-2 rounded-3 bg-light border small">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <strong>Mã phiếu: ${found.id}</strong>
        ${statusBadge}
      </div>
      <p class="mb-1"><strong>Câu hỏi:</strong> ${found.question}</p>
      ${
        found.answer
          ? `<p class="mb-0 text-success"><strong>Phản hồi:</strong> ${found.answer}</p>`
          : `<p class="mb-0 text-muted fst-italic">Câu hỏi của bạn đã được chuyển tới ${HospitalStore.getDepartmentName(found.department_id)}.</p>`
      }
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", async () => {
  const deptSelect = document.getElementById("departmentSelect");
  const qaDeptFilter = document.getElementById("qaDeptFilter");
  const form = document.getElementById("consultationForm");
  const lookupBtn = document.getElementById("ticketLookupBtn");

  if (deptSelect || qaDeptFilter) {
    const depts = await HospitalStore.getDepartments();
    depts.forEach((d) => {
      if (deptSelect) {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.name;
        deptSelect.appendChild(opt);
      }
      if (qaDeptFilter) {
        const opt2 = document.createElement("option");
        opt2.value = d.id;
        opt2.textContent = d.name;
        qaDeptFilter.appendChild(opt2);
      }
    });
  }

  if (form) form.addEventListener("submit", submitConsultationForm);
  if (qaDeptFilter) qaDeptFilter.addEventListener("change", renderPublishedConsultations);
  if (lookupBtn) lookupBtn.addEventListener("click", lookupTicketStatus);

  renderPublishedConsultations();
});