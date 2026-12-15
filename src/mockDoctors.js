// ข้อมูลแพทย์ที่ "ลงทะเบียนแล้ว" (ข้อมูลสมมติทั้งหมด สำหรับ mockup)
// ค่าใน dropdown ต้องตรงกับตัวเลือกใน data.js

const workTJ = {
  place: 'โรงพยาบาลธารใจ',
  phone: '02-000-1234',
  address: '99 ถนนธารใจ',
  subdistrict: 'บางธาร',
  district: 'เมืองธาร',
  province: 'นนทบุรี',
  zip: '11000',
};

export const registeredDoctors = [
  {
    code: 'D0001', his: true,
    title: 'นพ.', firstTh: 'ธนกร', lastTh: 'วงศ์ใหญ่',
    titleEn: 'Dr.', firstEn: 'Thanakorn', lastEn: 'Wongyai',
    nationalId: '1-0000-00001-01-1', birthDate: '1982-04-12', gender: 'ชาย', nationality: 'ไทย',
    license: 'ว.12345', doctorType: 'แพทย์ประจำ (Full-time)', startDate: '2015-06-01', expireDate: null,
    specialty: 'อายุรศาสตร์', subSpecialty: 'โรคหัวใจ', department: 'ศูนย์หัวใจ', languages: 'ไทย, อังกฤษ',
    fee: 800, bank: 'ธนาคารกสิกรไทย', accountNo: '000-1-00001-1', accountName: 'นพ.ธนกร วงศ์ใหญ่',
    bankBranch: 'สาขาเมืองธาร', taxId: '1000000001011',
    work: { ...workTJ, ext: '2101' },
    home: {
      mobile: '080-000-0001', phone: '', email: 'thanakorn.w@example.com', line: 'dr.thanakorn',
      sameAsWork: false, address: '12/3 หมู่บ้านสวนสมมติ', subdistrict: 'ท่าทราย', district: 'เมืองนนทบุรี',
      province: 'นนทบุรี', zip: '11000',
    },
    education: [
      { level: 'แพทยศาสตรบัณฑิต (พ.บ.)', institute: 'มหาวิทยาลัยสมมติ', country: 'ไทย', major: 'แพทยศาสตร์', year: '2549' },
      { level: 'วุฒิบัตร (ว.ว.)', institute: 'ราชวิทยาลัยอายุรแพทย์', country: 'ไทย', major: 'อายุรศาสตร์', year: '2555' },
      { level: 'อนุสาขา / Fellowship', institute: 'Example Heart Institute', country: 'สหรัฐอเมริกา', major: 'Cardiology', year: '2558' },
    ],
    schedule: [
      { day: 'จันทร์', start: '09:00', end: '12:00', clinic: 'ศูนย์หัวใจ', room: 'H-201', note: '' },
      { day: 'พุธ', start: '13:00', end: '16:00', clinic: 'ศูนย์หัวใจ', room: 'H-201', note: '' },
      { day: 'เสาร์', start: '09:00', end: '12:00', clinic: 'OPD อายุรกรรม', room: 'M-105', note: 'เฉพาะสัปดาห์ที่ 1, 3' },
    ],
    scheduleNote: 'รับเฉพาะผู้ป่วยนัดในวันเสาร์',
    display: { web: true, app: true, booking: true, telemed: true, price: true, kiosk: true },
  },
  {
    code: 'D0002', his: true,
    title: 'พญ.', firstTh: 'ปิยะนุช', lastTh: 'แสงทอง',
    titleEn: 'Dr.', firstEn: 'Piyanuch', lastEn: 'Saengthong',
    nationalId: '1-0000-00002-02-2', birthDate: '1987-09-03', gender: 'หญิง', nationality: 'ไทย',
    license: 'ว.23456', doctorType: 'แพทย์ประจำ (Full-time)', startDate: '2018-01-15', expireDate: null,
    specialty: 'กุมารเวชศาสตร์', subSpecialty: 'ภูมิแพ้เด็ก', department: 'OPD กุมารเวช', languages: 'ไทย, อังกฤษ',
    fee: 600, bank: 'ธนาคารไทยพาณิชย์', accountNo: '000-2-00002-2', accountName: 'พญ.ปิยะนุช แสงทอง',
    bankBranch: 'สาขาบางธาร', taxId: '1000000002022',
    work: { ...workTJ, ext: '3105' },
    home: {
      mobile: '080-000-0002', phone: '02-000-5555', email: 'piyanuch.s@example.com', line: '',
      sameAsWork: true, address: '', subdistrict: '', district: '', province: '', zip: '',
    },
    education: [
      { level: 'แพทยศาสตรบัณฑิต (พ.บ.)', institute: 'มหาวิทยาลัยสมมติ', country: 'ไทย', major: 'แพทยศาสตร์', year: '2554' },
      { level: 'วุฒิบัตร (ว.ว.)', institute: 'ราชวิทยาลัยกุมารแพทย์', country: 'ไทย', major: 'กุมารเวชศาสตร์', year: '2560' },
    ],
    schedule: [
      { day: 'อังคาร', start: '08:30', end: '12:00', clinic: 'OPD กุมารเวช', room: 'P-102', note: '' },
      { day: 'พฤหัสบดี', start: '08:30', end: '12:00', clinic: 'OPD กุมารเวช', room: 'P-102', note: '' },
    ],
    scheduleNote: '',
    display: { web: true, app: true, booking: true, telemed: false, price: true, kiosk: true },
  },
  {
    code: 'D0003', his: true,
    title: 'ผศ.นพ.', firstTh: 'กิตติพงษ์', lastTh: 'ศรีสุข',
    titleEn: 'Asst. Prof. Dr.', firstEn: 'Kittipong', lastEn: 'Srisuk',
    nationalId: '1-0000-00003-03-3', birthDate: '1978-12-20', gender: 'ชาย', nationality: 'ไทย',
    license: 'ว.34567', doctorType: 'แพทย์ที่ปรึกษา', startDate: '2012-03-01', expireDate: '2025-12-31',
    specialty: 'ศัลยศาสตร์', subSpecialty: 'ผ่าตัดส่องกล้อง', department: 'OPD ศัลยกรรม', languages: 'ไทย, อังกฤษ, จีน',
    fee: 1000, bank: 'ธนาคารกรุงเทพ', accountNo: '000-3-00003-3', accountName: 'นพ.กิตติพงษ์ ศรีสุข',
    bankBranch: 'สาขาเมืองธาร', taxId: '1000000003033',
    work: {
      place: 'คณะแพทยศาสตร์ มหาวิทยาลัยสมมติ', phone: '02-000-9000', ext: '45',
      address: '1 ถนนมหาวิทยาลัย', subdistrict: 'ในเมือง', district: 'เมือง', province: 'กรุงเทพมหานคร', zip: '10000',
    },
    home: {
      mobile: '080-000-0003', phone: '', email: 'kittipong.s@example.com', line: 'kittipong.md',
      sameAsWork: false, address: '88 ซอยสมมติ 8', subdistrict: 'คลองหนึ่ง', district: 'คลองหลวง',
      province: 'ปทุมธานี', zip: '12120',
    },
    education: [
      { level: 'แพทยศาสตรบัณฑิต (พ.บ.)', institute: 'มหาวิทยาลัยสมมติ', country: 'ไทย', major: 'แพทยศาสตร์', year: '2545' },
      { level: 'วุฒิบัตร (ว.ว.)', institute: 'ราชวิทยาลัยศัลยแพทย์', country: 'ไทย', major: 'ศัลยศาสตร์ทั่วไป', year: '2551' },
      { level: 'ปริญญาโท', institute: 'Example University', country: 'ญี่ปุ่น', major: 'Minimally Invasive Surgery', year: '2554' },
    ],
    schedule: [
      { day: 'ศุกร์', start: '13:00', end: '17:00', clinic: 'OPD ศัลยกรรม', room: 'S-301', note: '' },
    ],
    scheduleNote: 'งดตรวจช่วงประชุมวิชาการ (แจ้งล่วงหน้า)',
    display: { web: true, app: false, booking: false, telemed: false, price: false, kiosk: true },
  },
  {
    code: 'D0004', his: false,
    title: 'พญ.', firstTh: 'วรรณภา', lastTh: 'มีชัย',
    titleEn: 'Dr.', firstEn: 'Wannapa', lastEn: 'Meechai',
    nationalId: '1-0000-00004-04-4', birthDate: '1985-02-14', gender: 'หญิง', nationality: 'ไทย',
    license: 'ว.45678', doctorType: 'แพทย์ Part-time', startDate: '2020-07-01', expireDate: '2027-06-30',
    specialty: 'สูติศาสตร์-นรีเวชวิทยา', subSpecialty: 'เวชศาสตร์มารดาและทารกในครรภ์', department: 'OPD สูติ-นรีเวช', languages: 'ไทย',
    fee: 700, bank: 'ธนาคารกรุงไทย', accountNo: '000-4-00004-4', accountName: 'พญ.วรรณภา มีชัย',
    bankBranch: 'สาขาท่าทราย', taxId: '',
    work: { ...workTJ, ext: '4210' },
    home: {
      mobile: '080-000-0004', phone: '', email: 'wannapa.m@example.com', line: '',
      sameAsWork: false, address: '45 หมู่ 2', subdistrict: 'บางกระสอ', district: 'เมืองนนทบุรี',
      province: 'นนทบุรี', zip: '11000',
    },
    education: [
      { level: 'แพทยศาสตรบัณฑิต (พ.บ.)', institute: 'มหาวิทยาลัยสมมติ', country: 'ไทย', major: 'แพทยศาสตร์', year: '2552' },
      { level: 'วุฒิบัตร (ว.ว.)', institute: 'ราชวิทยาลัยสูตินรีแพทย์', country: 'ไทย', major: 'สูติศาสตร์-นรีเวชวิทยา', year: '2558' },
    ],
    schedule: [
      { day: 'เสาร์', start: '09:00', end: '15:00', clinic: 'OPD สูติ-นรีเวช', room: 'G-110', note: '' },
      { day: 'อาทิตย์', start: '09:00', end: '12:00', clinic: 'OPD สูติ-นรีเวช', room: 'G-110', note: 'สัปดาห์เว้นสัปดาห์' },
    ],
    scheduleNote: '',
    display: { web: true, app: true, booking: true, telemed: false, price: false, kiosk: true },
  },
  {
    code: 'D0005', his: true,
    title: 'นพ.', firstTh: 'อนุชา', lastTh: 'บุญมา',
    titleEn: 'Dr.', firstEn: 'Anucha', lastEn: 'Boonma',
    nationalId: '1-0000-00005-05-5', birthDate: '1990-07-30', gender: 'ชาย', nationality: 'ไทย',
    license: 'ว.56789', doctorType: 'แพทย์เวร', startDate: '2022-10-01', expireDate: '2026-06-30',
    specialty: 'เวชศาสตร์ฉุกเฉิน', subSpecialty: '', department: 'ห้องฉุกเฉิน (ER)', languages: 'ไทย, อังกฤษ',
    fee: 500, bank: 'ธนาคารออมสิน', accountNo: '000-5-00005-5', accountName: 'นพ.อนุชา บุญมา',
    bankBranch: 'สาขาเมืองธาร', taxId: '',
    work: { ...workTJ, ext: '1669' },
    home: {
      mobile: '080-000-0005', phone: '', email: 'anucha.b@example.com', line: 'anucha.er',
      sameAsWork: true, address: '', subdistrict: '', district: '', province: '', zip: '',
    },
    education: [
      { level: 'แพทยศาสตรบัณฑิต (พ.บ.)', institute: 'มหาวิทยาลัยสมมติ', country: 'ไทย', major: 'แพทยศาสตร์', year: '2557' },
      { level: 'วุฒิบัตร (ว.ว.)', institute: 'วิทยาลัยแพทย์ฉุกเฉิน', country: 'ไทย', major: 'เวชศาสตร์ฉุกเฉิน', year: '2563' },
    ],
    schedule: [
      { day: 'จันทร์', start: '20:00', end: '22:00', clinic: 'ห้องฉุกเฉิน (ER)', room: 'ER', note: 'เวรดึก (ต่อเนื่อง)' },
      { day: 'พฤหัสบดี', start: '20:00', end: '22:00', clinic: 'ห้องฉุกเฉิน (ER)', room: 'ER', note: 'เวรดึก (ต่อเนื่อง)' },
    ],
    scheduleNote: 'ตารางเวรเปลี่ยนรายเดือน',
    display: { web: false, app: false, booking: false, telemed: false, price: false, kiosk: false },
  },
  {
    code: 'D0006', his: false,
    title: 'พญ.', firstTh: 'ศิริพร', lastTh: 'ทองดี',
    titleEn: 'Dr.', firstEn: 'Siriporn', lastEn: 'Thongdee',
    nationalId: '1-0000-00006-06-6', birthDate: '1983-11-05', gender: 'หญิง', nationality: 'ไทย',
    license: 'ว.67890', doctorType: 'แพทย์ประจำ (Full-time)', startDate: '2016-05-16', expireDate: null,
    specialty: 'จักษุวิทยา', subSpecialty: 'จอประสาทตา', department: 'OPD ตา', languages: 'ไทย, อังกฤษ',
    fee: 900, bank: 'ธนาคารกรุงศรีอยุธยา', accountNo: '000-6-00006-6', accountName: 'พญ.ศิริพร ทองดี',
    bankBranch: 'สาขาบางธาร', taxId: '1000000006066',
    work: { ...workTJ, ext: '5102' },
    home: {
      mobile: '080-000-0006', phone: '', email: 'siriporn.t@example.com', line: '',
      sameAsWork: false, address: '7 ถนนสมมติ', subdistrict: 'ลาดยาว', district: 'จตุจักร',
      province: 'กรุงเทพมหานคร', zip: '10900',
    },
    education: [
      { level: 'แพทยศาสตรบัณฑิต (พ.บ.)', institute: 'มหาวิทยาลัยสมมติ', country: 'ไทย', major: 'แพทยศาสตร์', year: '2550' },
      { level: 'วุฒิบัตร (ว.ว.)', institute: 'ราชวิทยาลัยจักษุแพทย์', country: 'ไทย', major: 'จักษุวิทยา', year: '2556' },
      { level: 'อนุมัติบัตร (อ.ว.)', institute: 'ราชวิทยาลัยจักษุแพทย์', country: 'ไทย', major: 'จอประสาทตา', year: '2558' },
    ],
    schedule: [
      { day: 'จันทร์', start: '13:00', end: '16:00', clinic: 'OPD ตา', room: 'E-201', note: '' },
      { day: 'อังคาร', start: '09:00', end: '12:00', clinic: 'OPD ตา', room: 'E-201', note: '' },
      { day: 'ศุกร์', start: '09:00', end: '12:00', clinic: 'OPD ตา', room: 'E-202', note: 'ฉีดยาเข้าวุ้นตา' },
    ],
    scheduleNote: '',
    display: { web: true, app: true, booking: true, telemed: false, price: true, kiosk: true },
  },
];

// ออกจากงานแล้ว = มีวันที่ออกจากงาน และเลยวันนี้ไปแล้ว
export const isExpired = (d, today = new Date()) => !!d.expireDate && new Date(d.expireDate) < today;

export const MIN_SEARCH = 3;

// ค้นหาตาม field ที่กดปุ่มค้นหา: code | firstTh | lastTh | firstEn | lastEn
// ต้องพิมพ์อย่างน้อย 3 ตัวอักษร ไม่สนตัวพิมพ์เล็ก/ใหญ่
export function searchDoctors(field, query) {
  const q = (query ?? '').trim().toLowerCase();
  if (q.length < MIN_SEARCH) return [];
  return registeredDoctors.filter((d) => String(d[field] ?? '').toLowerCase().includes(q));
}
