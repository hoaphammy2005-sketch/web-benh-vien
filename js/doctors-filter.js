
const LEADER_DEFAULT_AVATARS = {
  "doc-bgd-01": "../img/le-thi-thuy-nga.png",
  "doc-bgd-02": "../img/tran-huu-vinh.png",
  "doc-bgd-03": "../img/nguyen-quang-vinh.png"
};

function getDoctorAvatarSVG(gender, isLeader) {
  const bg = isLeader ? "#FEF3C7" : gender === "female" ? "#E0F2FE" : "#E8F3FC";
  const coat = isLeader ? "#D97706" : gender === "female" ? "#009688" : "#005BAB";
  return `
    <svg width="82" height="82" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="rounded-circle border flex-shrink-0">
      <rect width="80" height="80" rx="40" fill="${bg}"/>
      <circle cx="40" cy="30" r="14" fill="#FDBA74"/>
      <path d="M16 74C16 58 26 50 40 50C54 50 64 58 64 74" fill="#FFFFFF"/>
      <path d="M28 52L40 66L52 52" stroke="${coat}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="68" r="2.5" fill="${coat}"/>
    </svg>
  `;
}

function renderDoctorMedia(doc) {
  const avatarSrc = doc.avatar || LEADER_DEFAULT_AVATARS[doc.id];
  if (!avatarSrc) {
    return getDoctorAvatarSVG(doc.gender, doc.isLeader);
  }

  return `
    <div class="position-relative flex-shrink-0" style="width: 82px; height: 82px;">
      <img
        src="${avatarSrc}"
        alt="${doc.degree} ${doc.full_name}"
        class="rounded-circle border border-2 border-primary-subtle shadow-sm w-100 h-100"
        style="object-fit: cover; object-position: top center;"
        onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none');"
      />
      <div class="d-none">
        ${getDoctorAvatarSVG(doc.gender, doc.isLeader)}
      </div>
    </div>
  `;
}

async function initDoctorsPage() {
  const gridEl = document.getElementById("doctorsGridContainer");
  if (!gridEl) return;

  const deptFilter = document.getElementById("doctorDeptFilter");
  const nameInput = document.getElementById("doctorSearchInput");
  const countEl = document.getElementById("doctorCountDisplay");

  const [doctors, departments] = await Promise.all([
    HospitalStore.getDoctors(),
    HospitalStore.getDepartments()
  ]);

  if (deptFilter) {
    const clinicalDepts = departments.filter((d) => d.group !== "PHONG_CHUC_NANG");
    clinicalDepts.forEach((dept) => {
      const opt = document.createElement("option");
      opt.value = dept.id;
      opt.textContent = dept.name;
      deptFilter.appendChild(opt);
    });
  }

  function renderDoctors() {
    const selectedDept = deptFilter ? deptFilter.value : "ALL";
    const keyword = normalizeVietnamese(nameInput ? nameInput.value : "");

    const filtered = doctors.filter((doc) => {
      const matchDept = selectedDept === "ALL" || doc.department_id === selectedDept;
      const matchName =
        normalizeVietnamese(doc.full_name).includes(keyword) ||
        normalizeVietnamese(doc.specialty).includes(keyword) ||
        normalizeVietnamese(doc.position).includes(keyword);
      return matchDept && matchName;
    });

    if (countEl) countEl.textContent = filtered.length;

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="col-12">
          <div class="medical-card p-5 text-center">
            <i class="bi bi-person-x fs-1 text-muted"></i>
            <h5 class="mt-3 fw-bold">Không tìm thấy bác sĩ phù hợp</h5>
            <p class="text-muted mb-0">Vui lòng chọn chuyên khoa khác hoặc xóa từ khóa tìm kiếm.</p>
          </div>
        </div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((doc) => {
        const deptName = HospitalStore.getDepartmentName(doc.department_id);
        const leaderTag = doc.isLeader
          ? `<span class="badge bg-warning text-dark ms-1">Ban Giám đốc</span>`
          : "";
        return `
          <div class="col-md-6 col-lg-4">
            <div class="medical-card p-4 h-100 d-flex flex-column ${doc.isLeader ? "border-warning border-2" : ""}">
              <div class="d-flex align-items-center gap-3 mb-3">
                ${renderDoctorMedia(doc)}
                <div>
                  <div class="mb-1">
                    <span class="badge bg-primary-subtle text-primary">${doc.degree}</span>
                    ${leaderTag}
                  </div>
                  <h5 class="fw-bold mb-0 fs-6">${doc.full_name}</h5>
                  <small class="text-danger fw-semibold">${doc.position || "Bác sĩ điều trị"}</small>
                </div>
              </div>
              <div class="mb-2">
                <span class="badge bg-info-subtle text-dark"><i class="bi bi-hospital me-1"></i>${deptName}</span>
              </div>
              <p class="small text-muted mb-3 flex-grow-1">
                <strong>Lĩnh vực chuyên sâu:</strong> ${doc.specialty}
              </p>
              <div class="p-2 rounded-3 bg-light border small">
                <i class="bi bi-clock-history text-primary me-1"></i>
                <strong>Lịch công tác:</strong> ${doc.schedule}
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  if (deptFilter) deptFilter.addEventListener("change", renderDoctors);
  if (nameInput) nameInput.addEventListener("input", renderDoctors);

  renderDoctors();
}

document.addEventListener("DOMContentLoaded", initDoctorsPage);