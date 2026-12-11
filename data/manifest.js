/* สารบัญคู่มือ ER Paperless · HOSxP Plus V5 — จัดตามวิดีโอสาธิต 4 คลิป */
window.Manual = window.Manual || {};

Manual.GROUPS = [
  { id: 'triage', title: 'ช่วงที่ 1 · คัดกรอง' },
  { id: 'doctor', title: 'ช่วงที่ 2 · แพทย์ตรวจและสั่งการรักษา' },
  { id: 'nurse', title: 'ช่วงที่ 3 · พยาบาล ER และส่งต่อ/จำหน่าย' },
];

Manual.CHAPTERS = [
  { id: 'triage-queue', num: 10, group: 'triage', roles: ['er_nurse_triage'], hasClip: true, title: 'คิวคัดกรอง: เปิดคิว → คัดกรอง → ส่งตรวจ', summary: 'ดูคิว ตรวจทานข้อมูลลงทะเบียน วัดสัญญาณชีพ ให้ระดับ ESI แล้วส่งเข้าคิวแพทย์' },
  { id: 'triage', num: 11, group: 'triage', roles: ['er_nurse_triage'], hasClip: true, title: 'คัดกรองผู้ป่วย 3 ราย ไม่มีกระดาษสักแผ่น', summary: 'อ่านบัตร เล่าอาการให้ AI เติมฟอร์ม Fast track ระดับ ESI และส่งตรวจ' },
  { id: 'doctor', num: 20, group: 'doctor', roles: ['er_doctor'], hasClip: true, title: 'แพทย์ ER: ตรวจ สั่ง วินิจฉัย ในหน้าเดียว', summary: 'สรุปเคส ประวัติและตรวจร่างกาย สั่งการรักษาด้วย Standing Order และวินิจฉัยด้วย AI' },
  { id: 'er-nurse', num: 30, group: 'nurse', roles: ['er_nurse'], hasClip: true, title: 'พยาบาล ER: รับคำสั่ง ให้ยา สังเกตอาการ ส่งต่อ', summary: 'รับคำสั่งแพทย์ บันทึกการให้ยา ติดตามรอบสังเกตอาการ และส่งต่อแบบ SBAR' },
];

Manual.PHASES = [
  { id: 1, title: 'คัดกรอง', en: 'TRIAGE', desc: 'อ่านบัตร คัดกรอง ให้ระดับ ESI และส่งตรวจ' },
  { id: 2, title: 'ตรวจรักษา', en: 'TREATMENT', desc: 'แพทย์ตรวจ สั่งการรักษา พยาบาลทำตามคำสั่งและสังเกตอาการ' },
  { id: 3, title: 'หลังการตรวจ', en: 'DISCHARGE', desc: 'Admit · Refer · กลับบ้าน ส่งต่อแบบ SBAR' },
];
/** เส้นทางผู้ป่วยบนหน้าแรก — t = เวลาในคลิปที่จะเปิดไป, img = รูปการ์ด */
Manual.JOURNEY = [
  { title: 'คิวคัดกรอง', desc: 'ดูคิวและเปิดคัดกรอง', chapter: 'triage-queue', phase: 1, img: 'assets/images/journey/thumb/patient-arrival.png' },
  { title: 'คัดกรองและ ESI', desc: 'อ่านบัตร เล่าอาการ Fast track', chapter: 'triage', phase: 1, img: 'assets/images/journey/thumb/triage-patient.png' },
  { title: 'แพทย์ตรวจ', desc: 'สรุปเคส ประวัติ ตรวจร่างกาย', chapter: 'doctor', phase: 2, img: 'assets/images/journey/thumb/patient-assessment.png' },
  { title: 'สั่งการรักษา', desc: 'Standing Order ตามโรค', chapter: 'doctor', t: '2:08', phase: 2, img: 'assets/images/journey/thumb/er-treatment.png' },
  { title: 'รับคำสั่งและให้ยา', desc: 'รับคำสั่ง บันทึกการให้ยา', chapter: 'er-nurse', phase: 2, img: 'assets/images/journey/thumb/er-workbench.png' },
  { title: 'สังเกตอาการ', desc: 'รอบ V/S และกิจกรรมพยาบาล', chapter: 'er-nurse', t: '1:51', phase: 2, img: 'assets/images/journey/thumb/patient-reevaluation.png' },
  { title: 'ส่งต่อ/จำหน่าย', desc: 'Admit · Refer · กลับบ้าน (SBAR)', chapter: 'er-nurse', t: '2:50', phase: 3, img: 'assets/images/journey/thumb/care-summary.png' },
];

/** บทที่มีเนื้อหาแล้ว */
Manual.READY = ['triage-queue', 'triage', 'doctor', 'er-nurse'];

/** บทแนะนำบนหน้าแรก (ไม่เกิน 4 บท) */
Manual.FEATURED = ['triage-queue', 'triage', 'doctor', 'er-nurse'];
/** รูปประจำบท (สัดส่วน 16:10) */
Manual.CHAPTER_IMG = {
  'triage-queue': 'assets/images/journey/thumb/patient-arrival.png',
  'triage': 'assets/images/journey/thumb/triage-patient.png',
  'doctor': 'assets/images/journey/thumb/patient-assessment.png',
  'er-nurse': 'assets/images/journey/thumb/er-treatment.png',
};

/** วันที่อัปเดตเนื้อหาล่าสุด (แสดงที่ส่วนท้ายเว็บ) */
Manual.UPDATED = '10 ธ.ค. 2569';

/** คู่มือฉบับเต็ม (PDF) — ไฟล์อยู่ใน assets/docs/  ·  roles ว่าง = ทุกบทบาทเห็น ไม่ผูกบทใด
    name = ชื่อไฟล์ตอนดาวน์โหลด, img = ภาพบนหน้าปก (ไม่มี = ไอคอนตั้งค่า)
    drive = ลิงก์ดาวน์โหลดตรงจาก Google Drive (uc?export=download&id=รหัสไฟล์) — QR รายเล่มสแกนแล้วได้ไฟล์ทันที */
Manual.DOCS = [
  { id: 'triage', file: 'assets/docs/manual-triage.pdf', name: 'คู่มือพยาบาลคัดกรอง_Triage_ฉบับภาพประกอบ.pdf', roles: ['er_nurse_triage'], chapters: ['triage-queue', 'triage'],
    who: 'พยาบาลคัดกรอง', title: 'คู่มือพยาบาลคัดกรอง', sub: 'Triage · ฉบับภาพประกอบ', pages: 31, size: '3.4 MB', tone: 'teal', img: 'assets/images/roles/er_nurse_triage.jpg', drive: 'https://drive.google.com/uc?export=download&id=1ZN7rOgpGyP13le4vNGWXfumyLNqv7U22' },
  { id: 'doctor', file: 'assets/docs/manual-er-doctor.pdf', name: 'คู่มือแพทย์ห้องฉุกเฉิน_ER_ฉบับภาพประกอบ.pdf', roles: ['er_doctor'], chapters: ['doctor'],
    who: 'แพทย์ ER', title: 'คู่มือแพทย์ห้องฉุกเฉิน', sub: 'ER Doctor · ฉบับภาพประกอบ', pages: 28, size: '3.5 MB', tone: 'blue', img: 'assets/images/roles/er_doctor.png', drive: 'https://drive.google.com/uc?export=download&id=1n3NYvR70_u1kW-5-akR8ie_wBx5aD0o_' },
  { id: 'er-nurse', file: 'assets/docs/manual-er-nurse.pdf', name: 'คู่มือพยาบาลห้องฉุกเฉิน_ER_ฉบับภาพประกอบ.pdf', roles: ['er_nurse'], chapters: ['er-nurse'],
    who: 'พยาบาล ER', title: 'คู่มือพยาบาลห้องฉุกเฉิน', sub: 'ER Nurse · ฉบับภาพประกอบ', pages: 32, size: '4.1 MB', tone: 'cyan', img: 'assets/images/roles/er_nurse.png', drive: 'https://drive.google.com/uc?export=download&id=1QWdyRrW78pulaokbvZjzmwnM-9N0oWr4' },
  { id: 'admin', file: 'assets/docs/manual-admin-standing-order.pdf', name: 'คู่มือผู้ดูแลระบบ_ตั้งค่า_Standing_Order_ด้วยการอ่าน_OCR.pdf', roles: [], chapters: [],
    who: 'ผู้ดูแลระบบ', title: 'คู่มือผู้ดูแลระบบ', sub: 'ตั้งค่า Standing Order ด้วย OCR', pages: 11, size: '1.1 MB', tone: 'violet', img: '', drive: 'https://drive.google.com/uc?export=download&id=1QkwjL_uTRFEasW8AuKd48aDL5iT5pOir' },
];
/** โฟลเดอร์รวมคู่มือบน Google Drive (QR หลักบนหน้าแรก) */
Manual.DOCS_FOLDER = 'https://drive.google.com/drive/folders/13dc9On9xgXDE_Jv_l6woKfzIJRQaA7Ue?usp=sharing';
Manual.DOCS_DATE = '8 ธ.ค. 2569';
/** ที่อยู่เว็บจริง เช่น 'https://<ชื่อผู้ใช้>.github.io/ERflow-v2/' — ใส่แล้ว QR รายเล่มชี้ไฟล์บนเว็บ แม้เปิดจากเครื่องตัวเอง */
Manual.SITE_URL = '';
