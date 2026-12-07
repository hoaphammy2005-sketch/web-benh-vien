// =========================================================================
// TRA CỨU BẢNG GIÁ DỊCH VỤ Y TẾ & DANH MỤC 3.420 KỸ THUẬT (25 CHUYÊN KHOA)
// =========================================================================

function normalizeVietnamese(str) {
  if (!str) return "";
  return str
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function filterMedicalServices(servicesList, keyword, selectedCategory) {
  const cleanKey = normalizeVietnamese(keyword);
  return servicesList.filter((item) => {
    const matchCategory =
      selectedCategory === "ALL" || item.category === selectedCategory;
    const matchKeyword =
      normalizeVietnamese(item.service_name).includes(cleanKey) ||
      normalizeVietnamese(item.service_code).includes(cleanKey) ||
      normalizeVietnamese(item.category).includes(cleanKey);
    return matchCategory && matchKeyword;
  });
}

function formatVND(amount) {
  return Number(amount || 0).toLocaleString("vi-VN") + " đ";
}

function calculatePatientPay(service, bhytRate) {
  const rate = Number(bhytRate);
  if (rate === 0) return service.price_standard;
  return Math.round(service.price_bhyt * ((100 - rate) / 100));
}

async function initServicesPage() {
  const tableBody = document.getElementById("servicesTableBody");
  if (!tableBody) return;

  const searchInput = document.getElementById("serviceSearchInput");
  const categorySelect = document.getElementById("serviceCategorySelect");
  const bhytRateSelect = document.getElementById("bhytRateSelect");
  const resultCountEl = document.getElementById("serviceResultCount");
  const emptyStateEl = document.getElementById("serviceEmptyState");
  const resetBtn = document.getElementById("resetServiceFilterBtn");

  const allServices = await HospitalStore.getServices();

  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("q");
  if (initialQuery && searchInput) {
    searchInput.value = initialQuery;
  }

  function renderTable() {
    const keyword = searchInput ? searchInput.value : "";
    const category = categorySelect ? categorySelect.value : "ALL";
    const bhytRate = bhytRateSelect ? bhytRateSelect.value : "80";

    const filtered = filterMedicalServices(allServices, keyword, category);
    if (resultCountEl) resultCountEl.textContent = filtered.length;

    if (filtered.length === 0) {
      tableBody.innerHTML = "";
      if (emptyStateEl) emptyStateEl.classList.remove("d-none");
      return;
    }

    if (emptyStateEl) emptyStateEl.classList.add("d-none");

    tableBody.innerHTML = filtered
      .map((item) => {
        const estimatedPay = calculatePatientPay(item, bhytRate);
        const deptName = HospitalStore.getDepartmentName(item.department_id);
        return `
          <tr>
            <td><span class="badge bg-primary-subtle text-primary fw-bold">${item.service_code}</span></td>
            <td>
              <div class="fw-semibold text-dark">${item.service_name}</div>
              <small class="text-muted"><i class="bi bi-hospital me-1"></i>${deptName}</small>
            </td>
            <td><span class="badge bg-light text-dark border">${item.category}</span></td>
            <td class="text-end price-tag">${formatVND(item.price_standard)}</td>
            <td class="text-end"><span class="bhyt-tag">${formatVND(item.price_bhyt)}</span></td>
            <td class="text-end fw-bold text-danger">${formatVND(estimatedPay)}</td>
            <td class="small text-muted">${item.note || "Thực hiện theo chỉ định bác sĩ"}</td>
          </tr>
        `;
      })
      .join("");
  }

  if (searchInput) searchInput.addEventListener("input", renderTable);
  if (categorySelect) categorySelect.addEventListener("change", renderTable);
  if (bhytRateSelect) bhytRateSelect.addEventListener("change", renderTable);

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "ALL";
      renderTable();
    });
  }

  renderTable();

  // Render lưới 25 chuyên khoa (3.420 kỹ thuật chuyên môn)
  const specGrid = document.getElementById("specialties25Grid");
  if (specGrid && typeof SPECIALTY_TECHNIQUES_25 !== "undefined") {
    specGrid.innerHTML = SPECIALTY_TECHNIQUES_25.map(
      (s) => `
      <div class="col-sm-6 col-md-4 col-lg-3">
        <div class="p-3 rounded-3 border bg-white h-100 d-flex justify-content-between align-items-center">
          <div>
            <small class="text-muted d-block">Chuyên khoa #${s.id}</small>
            <strong class="small text-dark">${s.name}</strong>
          </div>
          <span class="badge bg-primary rounded-pill ms-2">${s.count} KT</span>
        </div>
      </div>
    `
    ).join("");
  }
}

document.addEventListener("DOMContentLoaded", initServicesPage);