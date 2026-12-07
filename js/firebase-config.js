const STORAGE_KEYS = {
  DEPARTMENTS: "bvdkqt_anlao_departments_v2",
  DOCTORS: "bvdkqt_anlao_doctors_v2",
  SERVICES: "bvdkqt_anlao_services_v2",
  ARTICLES: "bvdkqt_anlao_articles_v2",
  CONSULTATIONS: "bvdkqt_anlao_consultations_v2",
  APPOINTMENTS: "bvdkqt_anlao_appointments_v2",
  ADMIN_SESSION: "bvdkqt_anlao_admin_v2",
  FONT_SCALE: "bvdkqt_anlao_font_v2"
};

function getHospitalLogoSVG(size = 44) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#FFFFFF" stroke="#005BAB" stroke-width="6"/>
      <path d="M27 26C35 36 35 64 27 74H37C44 64 44 36 37 26H27Z" fill="#005BAB"/>
      <path d="M73 26C65 36 65 64 73 74H63C56 64 56 36 63 26H73Z" fill="#005BAB"/>
      <rect x="44" y="24" width="12" height="52" fill="#D9232E"/>
      <rect x="26" y="44" width="48" height="12" fill="#D9232E"/>
      <polygon points="50,27 51.8,32.5 57.5,32.5 52.9,35.8 54.6,41.2 50,37.9 45.4,41.2 47.1,35.8 42.5,32.5 48.2,32.5" fill="#FACC15"/>
      <path d="M50 43V72M47 47C53 49 53 53 47 55C53 57 53 61 47 63C52 65 52 68 48 70" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `;
}

const SPECIALTY_TECHNIQUES_25 = [
  { id: 1, name: "Hồi sức cấp cứu và chống độc", deptId: "dept-hscc", count: 150 },
  { id: 2, name: "Nội khoa", deptId: "dept-noi", count: 146 },
  { id: 3, name: "Nhi khoa", deptId: "dept-nhi", count: 409 },
  { id: 4, name: "Da liễu", deptId: "dept-kb", count: 18 },
  { id: 5, name: "Tâm thần", deptId: "dept-noi", count: 16 },
  { id: 6, name: "Nội tiết", deptId: "dept-noi", count: 407 },
  { id: 7, name: "Y học cổ truyền", deptId: "dept-yhct", count: 196 },
  { id: 8, name: "Gây mê hồi sức", deptId: "dept-gmhs", count: 715 },
  { id: 9, name: "Ngoại khoa", deptId: "dept-ngoai", count: 472 },
  { id: 10, name: "Bỏng", deptId: "dept-ngoai", count: 33 },
  { id: 11, name: "Ung bướu", deptId: "dept-ngoai", count: 32 },
  { id: 12, name: "Phụ sản", deptId: "dept-san", count: 145 },
  { id: 13, name: "Mắt", deptId: "dept-ngoai", count: 35 },
  { id: 14, name: "Tai mũi họng", deptId: "dept-ngoai", count: 83 },
  { id: 15, name: "Răng – Hàm – Mặt", deptId: "dept-ngoai", count: 58 },
  { id: 16, name: "Phục hồi chức năng", deptId: "dept-yhct", count: 44 },
  { id: 17, name: "Điện quang (CT 80 dãy, MRI 1.5T, X-quang)", deptId: "dept-cdha", count: 263 },
  { id: 18, name: "Nội soi chẩn đoán can thiệp", deptId: "dept-cdha", count: 35 },
  { id: 19, name: "Thăm dò chức năng", deptId: "dept-cdha", count: 25 },
  { id: 20, name: "Huyết học truyền máu", deptId: "dept-xn", count: 66 },
  { id: 21, name: "Hóa sinh", deptId: "dept-xn", count: 136 },
  { id: 22, name: "Vi sinh - Ký sinh trùng", deptId: "dept-xn", count: 125 },
  { id: 23, name: "Giải phẫu bệnh", deptId: "dept-xn", count: 46 },
  { id: 24, name: "Phẫu thuật nội soi (Karl Storz)", deptId: "dept-ngoai", count: 121 },
  { id: 25, name: "Phẫu thuật tạo hình thẩm mỹ", deptId: "dept-ngoai", count: 26 }
];

const DEFAULT_SEED_DATA = {
  departments: [
    { id: "dept-kb", code: "KKB", name: "Khoa Khám bệnh", group: "LAM_SANG", head: "BSCKI. Vũ Thị Lê Hạnh", staffSummary: "11 Bác sĩ, 10 Điều dưỡng", beds: "Khám ngoại trú", location: "Tầng 1 & Tầng 2 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 101)", description: "Tiếp đón, CSKH, khám đa khoa & chuyên khoa sâu." },
    { id: "dept-hscc", code: "HSCC-TNT", name: "Khoa Hồi sức cấp cứu – Thận nhân tạo", group: "LAM_SANG", head: "BS. Phạm Thị Huyền", staffSummary: "06 Bác sĩ, 09 Điều dưỡng", beds: "05 giường", location: "Tầng 1 & Tầng 5 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 115)", description: "Thường trực cấp cứu 24/24 giờ và lọc máu thận nhân tạo." },
    { id: "dept-noi", code: "KNOI", name: "Khoa Nội", group: "LAM_SANG", head: "BSCKI. Đặng Thị Thêu", staffSummary: "06 Bác sĩ, 11 Điều dưỡng", beds: "30 giường bệnh", location: "Tầng 9, 10 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 209)", description: "Điều trị nội trú Tim mạch, Nội tiết – Đái tháo đường, Hô hấp, Tiêu hóa." },
    { id: "dept-ngoai", code: "KNGOAI", name: "Khoa Ngoại – Liên chuyên khoa", group: "LAM_SANG", head: "BSCKII. Quản Quốc Quyền", staffSummary: "19 Bác sĩ, 13 Điều dưỡng", beds: "25 giường bệnh", location: "Tầng 6, 7 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 206)", description: "Phẫu thuật nội soi Karl Storz, chấn thương chỉnh hình, RHM – TMH – Mắt." },
    { id: "dept-nhi", code: "KNHI", name: "Khoa Nhi", group: "LAM_SANG", head: "BSCKI. Phạm Thị Hà", staffSummary: "05 Bác sĩ, 11 Điều dưỡng", beds: "30 giường bệnh", location: "Tầng 10, 11 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 210)", description: "Khám và điều trị các bệnh lý nhi khoa." },
    { id: "dept-san", code: "KSAN", name: "Khoa Sản phụ khoa", group: "LAM_SANG", head: "BSCKII. Nguyễn Thị Hương", staffSummary: "06 Bác sĩ, 13 ĐD & Hộ sinh", beds: "25 giường bệnh", location: "Tầng 4 & Tầng 7, 8 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 207)", description: "Quản lý thai sản trọn gói, phẫu thuật sản phụ khoa." },
    { id: "dept-yhct", code: "YHCT-PHCN", name: "Khoa Y học cổ truyền – Phục hồi chức năng", group: "LAM_SANG", head: "BS. Lê Thị Luyến", staffSummary: "04 Bác sĩ, 05 ĐD & KTV", beds: "05 giường bệnh", location: "Tầng 3 – Tòa nhà số 2", phone: "02253.922.666 (Ext: 303)", description: "Kết hợp y học cổ truyền và vật lý trị liệu – phục hồi chức năng." },
    { id: "dept-gmhs", code: "GMHS", name: "Khoa Gây mê hồi sức", group: "LAM_SANG", head: "BSCKII. Trần Văn Út", staffSummary: "04 Bác sĩ, 10 Điều dưỡng", beds: "03 phòng mổ quốc tế", location: "Tầng 4 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 204)", description: "Đảm bảo an toàn gây mê và hồi tỉnh sau phẫu thuật." },
    { id: "dept-cdha", code: "CDHA-TDCN", name: "Khoa Chẩn đoán hình ảnh – Thăm dò chức năng", group: "CAN_LAM_SANG", head: "BSCKI. Nguyễn Tiến Thịnh", staffSummary: "07 Bác sĩ, 12 ĐD/KTV", beds: "Hệ thống PACS", location: "Tầng 3 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 203)", description: "MRI 1.5T, CT 80 dãy 160 lát, siêu âm màu 4D và nội soi tiêu hóa." },
    { id: "dept-xn", code: "KXN", name: "Khoa Xét nghiệm", group: "CAN_LAM_SANG", head: "DSCKI. Phạm Thị Lan", staffSummary: "02 Bác sĩ, 10 ĐD/KTV", beds: "Hệ thống LIS", location: "Tầng 3 & Tầng 5 – Tòa nhà số 1", phone: "02253.922.666 (Ext: 205)", description: "Hệ thống xét nghiệm tự động Beckman Coulter, Roche." }
  ],

  doctors: [
    { id: "doc-bgd-01", department_id: "dept-kb", full_name: "Lê Thị Thúy Nga", degree: "ThS.BSCKI", position: "Giám đốc điều hành Bệnh viện", specialty: "Quản lý y tế, Khám và tư vấn Nội khoa tổng quát", schedule: "Thứ 2, Thứ 4, Thứ 6 (07:30 - 16:30)", gender: "female", avatar: "img/le-thi-thuy-nga.png", isLeader: true },
    { id: "doc-bgd-02", department_id: "dept-ngoai", full_name: "Trần Hữu Vinh", degree: "PGS.TS.BS", position: "Phó Giám đốc Bệnh viện", specialty: "Chuyên gia đầu ngành Ngoại khoa & Phẫu thuật chuyên sâu", schedule: "Thứ 3, Thứ 5 (07:30 - 16:30)", gender: "male", avatar: "img/tran-huu-vinh.png", isLeader: true },
    { id: "doc-bgd-03", department_id: "dept-noi", full_name: "Nguyễn Quang Vinh", degree: "ThS.BS", position: "Phó Giám đốc – Người chịu trách nhiệm chuyên môn", specialty: "Nội khoa tổng hợp, Hồi sức cấp cứu & Quản lý chất lượng", schedule: "Thứ 2 đến Thứ 6 (07:30 - 16:30)", gender: "male", avatar: "img/nguyen-quang-vinh.png", isLeader: true },
    { id: "doc-01", department_id: "dept-kb", full_name: "Vũ Thị Lê Hạnh", degree: "BSCKI", position: "Trưởng khoa Khám bệnh", specialty: "Khám sàng lọc đa khoa, Tư vấn sức khỏe định kỳ", schedule: "Thứ 2 đến Thứ 7 (07:30 - 16:30)", gender: "female", avatar: "", isLeader: false },
    { id: "doc-02", department_id: "dept-hscc", full_name: "Phạm Thị Huyền", degree: "BS", position: "Trưởng khoa Hồi sức cấp cứu – Thận nhân tạo", specialty: "Hồi sức tích cực, Cấp cứu đa khoa, Lọc máu thận nhân tạo", schedule: "Thứ 2 đến Thứ 7 (07:30 - 16:30)", gender: "female", avatar: "", isLeader: false },
    { id: "doc-03", department_id: "dept-noi", full_name: "Đặng Thị Thêu", degree: "BSCKI", position: "Trưởng khoa Nội", specialty: "Tim mạch, Tăng huyết áp, Đái tháo đường, Hô hấp", schedule: "Thứ 2, Thứ 4, Thứ 6 (07:30 - 16:30)", gender: "female", avatar: "", isLeader: false },
    { id: "doc-04", department_id: "dept-ngoai", full_name: "Quản Quốc Quyền", degree: "BSCKII", position: "Trưởng khoa Ngoại – Liên chuyên khoa", specialty: "Phẫu thuật nội soi tiêu hóa, Chấn thương chỉnh hình", schedule: "Thứ 3, Thứ 5, Thứ 7 (07:30 - 16:30)", gender: "male", avatar: "", isLeader: false },
    { id: "doc-05", department_id: "dept-nhi", full_name: "Phạm Thị Hà", degree: "BSCKI", position: "Trưởng khoa Nhi", specialty: "Bệnh lý hô hấp, tiêu hóa trẻ em & Tư vấn dinh dưỡng nhi", schedule: "Thứ 2, Thứ 3, Thứ 5, Thứ 6 (07:30 - 16:30)", gender: "female", avatar: "", isLeader: false },
    { id: "doc-06", department_id: "dept-san", full_name: "Nguyễn Thị Hương", degree: "BSCKII", position: "Trưởng khoa Sản phụ khoa", specialty: "Quản lý thai kỳ, Phẫu thuật sản phụ khoa, Sàng lọc trước sinh", schedule: "Thứ 2, Thứ 4, Thứ 6 (07:30 - 16:30)", gender: "female", avatar: "", isLeader: false },
    { id: "doc-07", department_id: "dept-yhct", full_name: "Lê Thị Luyến", degree: "BS", position: "Trưởng khoa Y học cổ truyền – PHCN", specialty: "Châm cứu, Vật lý trị liệu, Phục hồi chức năng vận động", schedule: "Thứ 2 đến Thứ 6 (07:30 - 16:30)", gender: "female", avatar: "", isLeader: false },
    { id: "doc-09", department_id: "dept-cdha", full_name: "Nguyễn Tiến Thịnh", degree: "BSCKI", position: "Trưởng khoa Chẩn đoán hình ảnh – TDCN", specialty: "Cộng hưởng từ MRI 1.5T, CT 80 dãy, Siêu âm Doppler 4D", schedule: "Thứ 2 đến Thứ 7 (07:30 - 16:30)", gender: "male", avatar: "", isLeader: false }
  ],

  services: [
    { id: "srv-01", department_id: "dept-kb", service_code: "KB-QT01", service_name: "Khám bệnh chuyên khoa tiêu chuẩn Quốc tế", category: "Khám bệnh", price_standard: 150000, price_bhyt: 42100, note: "Áp dụng thông tuyến BHYT" },
    { id: "srv-02", department_id: "dept-kb", service_code: "KB-CG02", service_name: "Khám & Hội chẩn cùng Chuyên gia / PGS / TS", category: "Khám bệnh", price_standard: 300000, price_bhyt: 42100, note: "Đặt lịch trước để ưu tiên khung giờ" },
    { id: "srv-03", department_id: "dept-cdha", service_code: "MRI-15T", service_name: "Chụp Cộng hưởng từ (MRI 1.5 Tesla) sọ não / cột sống", category: "Chẩn đoán hình ảnh", price_standard: 1950000, price_bhyt: 1540000, note: "Tầng 3 Tòa nhà số 1" },
    { id: "srv-04", department_id: "dept-cdha", service_code: "CT-80D", service_name: "Chụp Cắt lớp vi tính (CT 80 dãy - 160 lát cắt uCT 780)", category: "Chẩn đoán hình ảnh", price_standard: 1250000, price_bhyt: 920000, note: "Tầng 3 Tòa nhà số 1" }
  ],

  articles: [
    { id: "art-01", title: "Bệnh viện Đa khoa Quốc tế An Lão hoàn thiện cơ sở vật chất 18 tầng & sẵn sàng phục vụ nhân dân", category: "TIN_HOAT_DONG", summary: "Với quy mô 120 giường bệnh, tổng diện tích sàn 21.829,2 m² cùng 298 cán bộ nhân viên, BVĐK Quốc tế An Lão mang đến dịch vụ y tế chất lượng cao ngay tại cửa ngõ phía Tây Hải Phòng.", content: "<p>Được đầu tư xây dựng bởi <strong>Tổng Công ty Hàng Kênh – CTCP</strong> tại Thôn Câu Hạ A, xã An Quang, TP. Hải Phòng, Bệnh viện Đa khoa Quốc tế An Lão sở hữu khối nhà chính cao 18 tầng hiện đại.</p>", published_at: "2026-12-05" },
    { id: "art-02", title: "Khám phá hệ thống chẩn đoán hình ảnh & xét nghiệm tự động chuẩn quốc tế tại BVĐKQT An Lão", category: "TRANG_THIET_BI", summary: "Bệnh viện đầu tư đồng bộ máy Cộng hưởng từ MRI 1.5 Tesla, CT 80 dãy 160 lát cắt, hệ thống xét nghiệm Beckman Coulter – Roche kèm băng chuyền chuyển mẫu tự động.", content: "<p>Hệ thống Cộng hưởng từ (MRI) 1.5 Tesla & CT 80 dãy 160 lát (uCT 780) cho độ phân giải cao.</p>", published_at: "2026-12-02" },
    { id: "art-03", title: "Hướng dẫn quy trình khám Bảo hiểm y tế thông tuyến & Bảo lãnh viện phí tại BVĐKQT An Lão", category: "HUONG_DAN_KHAM", summary: "Người dân có thẻ BHYT đăng ký ban đầu tại các cơ sở tuyến xã, tuyến huyện đều được hưởng quyền lợi BHYT đúng tuyến khi đến khám ngoại trú tại bệnh viện.", content: "<p>Tiếp đón nhanh chóng ngay tại Sảnh Tầng 1 với hệ thống quét mã CCCD gắn chip và ứng dụng VNeID mức 2.</p>", published_at: "2026-11-28" }
  ],

  consultations: [
    { id: "ALQT0101", department_id: "dept-kb", patient_name: "Nguyễn Minh Tuấn", phone: "0912345678", question: "Bệnh viện có áp dụng khám Bảo hiểm y tế thông tuyến không ạ?", answer: "Chào anh Tuấn! Bệnh viện áp dụng thanh toán BHYT thông tuyến ngoại trú và tiếp đón bằng CCCD gắn chip / VNeID tại Tầng 1 ạ.", status: "PUBLISHED", created_at: "2026-12-01" }
  ],

  appointments: [
    {
      id: "AIH-20261206-1024",
      patient_name: "Nguyễn Văn An",
      phone: "0912345678",
      birth_year: "1985",
      gender: "Nam",
      visit_type: "Khám BHYT",
      specialty_name: "Nội khoa",
      doctor_id: "doc-03",
      doctor_name: "BSCKI. Đặng Thị Thêu",
      appointment_date: "2026-12-08",
      time_slot: "08:30",
      symptoms: "Đo huyết áp định kỳ và kiểm tra đường huyết buổi sáng",
      status: "CONFIRMED",
      created_at: "2026-12-06 09:15"
    },
    {
      id: "AIH-20261207-2048",
      patient_name: "Trần Thị Thu Hà",
      phone: "0987654321",
      birth_year: "1994",
      gender: "Nữ",
      visit_type: "Khám dịch vụ",
      specialty_name: "Phụ sản",
      doctor_id: "doc-06",
      doctor_name: "BSCKII. Nguyễn Thị Hương",
      appointment_date: "2026-12-08",
      time_slot: "09:30",
      symptoms: "Siêu âm thai định kỳ 4D",
      status: "PENDING",
      created_at: "2026-12-07 08:20"
    },
    {
      id: "AIH-20261205-0815",
      patient_name: "Lê Hoàng Nam",
      phone: "0934567890",
      birth_year: "1978",
      gender: "Nam",
      visit_type: "Khám dịch vụ",
      specialty_name: "Ngoại khoa",
      doctor_id: "doc-bgd-02",
      doctor_name: "PGS.TS.BS. Trần Hữu Vinh",
      appointment_date: "2026-12-05",
      time_slot: "14:00",
      symptoms: "Tư vấn phẫu thuật nội soi",
      status: "COMPLETED",
      created_at: "2026-12-04 15:40"
    }
  ]
};

// =========================================================================
// LỚP QUẢN LÝ DỮ LIỆU THỐNG NHẤT (HospitalStore)
// =========================================================================
const HospitalStore = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.DEPARTMENTS)) localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(DEFAULT_SEED_DATA.departments));
    if (!localStorage.getItem(STORAGE_KEYS.DOCTORS)) localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(DEFAULT_SEED_DATA.doctors));
    if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(DEFAULT_SEED_DATA.services));
    if (!localStorage.getItem(STORAGE_KEYS.ARTICLES)) localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(DEFAULT_SEED_DATA.articles));
    if (!localStorage.getItem(STORAGE_KEYS.CONSULTATIONS)) localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(DEFAULT_SEED_DATA.consultations));
    if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_SEED_DATA.appointments));
  },

  _read(key) {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
      return [];
    }
  },

  _write(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  async getDepartments() { return this._read(STORAGE_KEYS.DEPARTMENTS); },

  getDepartmentName(deptId) {
    const depts = this._read(STORAGE_KEYS.DEPARTMENTS);
    const found = depts.find((d) => d.id === deptId);
    return found ? found.name : "Khoa Khám bệnh";
  },

  async getDoctors() { return this._read(STORAGE_KEYS.DOCTORS); },

  async addDoctor(doctorObj) {
    const list = this._read(STORAGE_KEYS.DOCTORS);
    const newItem = { id: "doc-" + Date.now().toString(36), isLeader: false, avatar: "", ...doctorObj };
    list.unshift(newItem);
    this._write(STORAGE_KEYS.DOCTORS, list);
    return newItem;
  },

  async updateDoctor(id, updatedFields) {
    const list = this._read(STORAGE_KEYS.DOCTORS).map((d) =>
      d.id === id ? { ...d, ...updatedFields } : d
    );
    this._write(STORAGE_KEYS.DOCTORS, list);
  },

  async deleteDoctor(id) {
    this._write(STORAGE_KEYS.DOCTORS, this._read(STORAGE_KEYS.DOCTORS).filter((item) => item.id !== id));
  },

  async getServices() { return this._read(STORAGE_KEYS.SERVICES); },
  async addService(serviceObj) {
    const list = this._read(STORAGE_KEYS.SERVICES);
    const newItem = { id: "srv-" + Date.now().toString(36), ...serviceObj };
    list.unshift(newItem);
    this._write(STORAGE_KEYS.SERVICES, list);
    return newItem;
  },
  async deleteService(id) {
    this._write(STORAGE_KEYS.SERVICES, this._read(STORAGE_KEYS.SERVICES).filter((item) => item.id !== id));
  },

  async getArticles() { return this._read(STORAGE_KEYS.ARTICLES); },
  async addArticle(articleObj) {
    const list = this._read(STORAGE_KEYS.ARTICLES);
    const newItem = { id: "art-" + Date.now().toString(36), published_at: new Date().toISOString().slice(0, 10), ...articleObj };
    list.unshift(newItem);
    this._write(STORAGE_KEYS.ARTICLES, list);
    return newItem;
  },
  async deleteArticle(id) {
    this._write(STORAGE_KEYS.ARTICLES, this._read(STORAGE_KEYS.ARTICLES).filter((item) => item.id !== id));
  },

  async getConsultations() { return this._read(STORAGE_KEYS.CONSULTATIONS); },
  async addConsultation(payload) {
    const list = this._read(STORAGE_KEYS.CONSULTATIONS);
    const ticketId = "ALQT" + Math.floor(1000 + Math.random() * 9000);
    const newItem = { id: ticketId, department_id: payload.department_id, patient_name: payload.patient_name, phone: payload.phone, question: payload.question, answer: "", status: "PENDING", created_at: new Date().toISOString().slice(0, 10) };
    list.unshift(newItem);
    this._write(STORAGE_KEYS.CONSULTATIONS, list);
    return newItem;
  },
  async answerConsultation(id, answerText) {
    const list = this._read(STORAGE_KEYS.CONSULTATIONS).map((item) => item.id === id ? { ...item, answer: answerText, status: "PUBLISHED" } : item);
    this._write(STORAGE_KEYS.CONSULTATIONS, list);
  },
  async deleteConsultation(id) {
    this._write(STORAGE_KEYS.CONSULTATIONS, this._read(STORAGE_KEYS.CONSULTATIONS).filter((item) => item.id !== id));
  },

  // === QUẢN LÝ LỊCH HẸN KHÁM TRỰC TUYẾN ===
  async getAppointments() {
    return this._read(STORAGE_KEYS.APPOINTMENTS);
  },

  async getBookedSlots(doctorId, dateStr) {
    const list = this._read(STORAGE_KEYS.APPOINTMENTS);
    return list
      .filter((a) => a.doctor_id === doctorId && a.appointment_date === dateStr && a.status !== "CANCELLED")
      .map((a) => a.time_slot);
  },

  async createAppointment(payload) {
    const list = this._read(STORAGE_KEYS.APPOINTMENTS);
    const isConflict = list.some(
      (a) =>
        a.doctor_id === payload.doctor_id &&
        a.appointment_date === payload.appointment_date &&
        a.time_slot === payload.time_slot &&
        a.status !== "CANCELLED"
    );
    if (isConflict) {
      throw new Error("Khung giờ này của bác sĩ đã có người đặt. Vui lòng chọn khung giờ khác!");
    }

    const datePart = payload.appointment_date.replaceAll("-", "");
    const randCode = Math.floor(1000 + Math.random() * 9000);
    const bookingCode = `AIH-${datePart}-${randCode}`;

    const newRecord = {
      id: bookingCode,
      ...payload,
      status: "PENDING",
      created_at: new Date().toLocaleString("vi-VN")
    };
    list.unshift(newRecord);
    this._write(STORAGE_KEYS.APPOINTMENTS, list);
    return newRecord;
  },

  async updateAppointmentStatus(id, newStatus) {
    const list = this._read(STORAGE_KEYS.APPOINTMENTS).map((a) =>
      a.id === id ? { ...a, status: newStatus } : a
    );
    this._write(STORAGE_KEYS.APPOINTMENTS, list);
  },

  getCurrentAdmin() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION));
    } catch (e) {
      return null;
    }
  },

  async loginAdmin(email, password) {
    if (
      (email === "admin@aih.vn" && password === "Admin@123") ||
      (email === "anlao@aih.vn" && password === "Admin@123")
    ) {
      const user = { email, role: "Quản trị viên BVĐK Quốc tế An Lão" };
      localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(user));
      return user;
    }
    throw new Error("Email hoặc mật khẩu quản trị không chính xác.");
  },

  async logoutAdmin() {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
  },

  resetAllDemoData() {
    Object.values(STORAGE_KEYS).forEach((k) => {
      if (k !== STORAGE_KEYS.ADMIN_SESSION && k !== STORAGE_KEYS.FONT_SCALE) {
        localStorage.removeItem(k);
      }
    });
    this.init();
  }
};

function setFontScale(scale) {
  const html = document.documentElement;
  html.classList.remove("font-lg", "font-xl");
  if (scale === "lg") html.classList.add("font-lg");
  if (scale === "xl") html.classList.add("font-xl");
  localStorage.setItem(STORAGE_KEYS.FONT_SCALE, scale);
  document.querySelectorAll(".font-scale-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.scale === scale);
  });
}

function openArticleModal(articleId) {
  HospitalStore.getArticles().then((articles) => {
    const art = articles.find((a) => a.id === articleId);
    if (!art) return;
    let modalEl = document.getElementById("globalArticleModal");
    if (!modalEl) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = `<div class="modal fade" id="globalArticleModal" tabindex="-1"><div class="modal-dialog modal-lg modal-dialog-scrollable"><div class="modal-content border-0 rounded-4"><div class="modal-header text-white" style="background:#005BAB;"><h5 class="modal-title fw-bold" id="globalArticleTitle"></h5><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button></div><div class="modal-body p-4"><div class="mb-3 text-muted small"><span class="badge bg-primary-subtle text-primary me-2" id="globalArticleCategory"></span><span id="globalArticleDate"></span></div><div id="globalArticleBody" class="fs-6 lh-lg"></div></div></div></div></div>`;
      document.body.appendChild(wrapper.firstElementChild);
      modalEl = document.getElementById("globalArticleModal");
    }
    document.getElementById("globalArticleTitle").textContent = art.title;
    document.getElementById("globalArticleCategory").textContent = art.category;
    document.getElementById("globalArticleDate").textContent = art.published_at;
    document.getElementById("globalArticleBody").innerHTML = art.content;
    new bootstrap.Modal(modalEl).show();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  HospitalStore.init();
  setFontScale(localStorage.getItem(STORAGE_KEYS.FONT_SCALE) || "normal");
  document.querySelectorAll(".hospital-logo-slot").forEach((slot) => {
    slot.innerHTML = getHospitalLogoSVG(Number(slot.dataset.size || 44));
  });
});