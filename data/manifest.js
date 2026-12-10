/* สารบัญคู่มือ ER Paperless · HOSxP Plus V5 — จัดตามวิดีโอสาธิต 4 คลิป */
window.Manual = window.Manual || {};

Manual.GROUPS = [
  { id: 'start', title: 'เริ่มต้นใช้งาน' },
  { id: 'triage', title: 'ช่วงที่ 1 · คัดกรอง' },
  { id: 'doctor', title: 'ช่วงที่ 2 · แพทย์ตรวจและสั่งการรักษา' },
  { id: 'nurse', title: 'ช่วงที่ 3–4 · พยาบาล ER และออกจาก ER' },
];

Manual.CHAPTERS = [
  { id: 'er-overview', num: 1, group: 'start', roles: ['all'], title: 'ภาพรวม ER Paperless · 4 ช่วงงาน ระบบเดียว', summary: 'คัดกรอง → แพทย์ → พยาบาล ER → ออกจาก ER ข้อมูลไหลต่อโดยไม่ต้องเขียนซ้ำ' },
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
  { title: 'สังเกตอาการ', desc: 'รอบ V/S และกิจกรรมพยาบาล', chapter: 'er-nurse', t: '2:01', phase: 2, img: 'assets/images/journey/thumb/patient-reevaluation.png' },
  { title: 'ส่งต่อ/จำหน่าย', desc: 'Admit · Refer · กลับบ้าน (SBAR)', chapter: 'er-nurse', t: '2:50', phase: 3, img: 'assets/images/journey/thumb/care-summary.png' },
];

/** บทที่มีเนื้อหาแล้ว */
Manual.READY = ['er-overview', 'triage-queue', 'triage', 'doctor', 'er-nurse'];

/** บทแนะนำบนหน้าแรก (ไม่เกิน 4 บท) */
Manual.FEATURED = ['triage-queue', 'triage', 'doctor', 'er-nurse'];
/** รูปประจำบท (สัดส่วน 16:10) */
Manual.CHAPTER_IMG = {
  'er-overview': 'assets/images/journey/er-flow-map.jpg',
  'triage-queue': 'assets/images/journey/thumb/patient-arrival.png',
  'triage': 'assets/images/journey/thumb/triage-patient.png',
  'doctor': 'assets/images/journey/thumb/patient-assessment.png',
  'er-nurse': 'assets/images/journey/thumb/er-treatment.png',
};

/** วันที่อัปเดตเนื้อหาล่าสุด (แสดงที่ส่วนท้ายเว็บ) */
Manual.UPDATED = '10 ธ.ค. 2569';
