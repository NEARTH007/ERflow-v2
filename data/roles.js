/* บทบาทตามวิดีโอ ER Paperless: คัดกรอง → แพทย์ → พยาบาล ER
   short = ชื่อสั้นที่แสดงในเมนูข้าง */
window.Manual = window.Manual || {};
Manual.ROLES = [
  { id: 'all', name: 'ทุกบทบาท', short: 'ทั้งหมด', hint: 'ดูครบ 4 ช่วงงานของ ER Paperless' },
  { id: 'er_nurse_triage', name: 'พยาบาลคัดกรอง', short: 'คัดกรอง', hint: 'อ่านบัตร คัดกรอง ระดับ ESI และส่งตรวจ' },
  { id: 'er_doctor', name: 'แพทย์ ER', short: 'แพทย์', hint: 'ตรวจ สั่งการรักษา วินิจฉัย และส่งต่อ' },
  { id: 'er_nurse', name: 'พยาบาล ER', short: 'พยาบาล', hint: 'รับคำสั่ง ให้ยา สังเกตอาการ และส่งต่อ' },
];
