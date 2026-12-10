/* บทที่ 10 · คิวคัดกรอง — วิดีโอ media/triage-queue/clip.mp4 (1:58) */
window.Manual = window.Manual || {};
(function () {
  const F = [0.005, 0.005, 0.99, 0.99];            // จุดเน้นภาพนิ่ง = ทั้งภาพ
  const S = (n, title) => ({ src: `screens/step-0${n}.jpg`, size: [820, 540], title });
  const R = ['er_nurse_triage'];
  Manual.chapterData = Manual.chapterData || {};
  Manual.chapterData['triage-queue'] = {
    scene: {
      id: 'triage-queue', rev: '1', base: 'media/triage-queue/', brand: 'BMS ER Paperless', num: 10,
      title: 'คิวคัดกรอง', video: { current: true, src: 'clip.mp4', poster: 'screens/poster.jpg' },
      intro: { duration: 11 }, outro: { duration: 0 },
      segments: [
        { label: 'ดูคิวและลำดับ ESI', roles: R, duration: 19, focus: F, screen: S(1, 'คิวคัดกรอง'),
          subtitle: 'แตะ "ดูคิว" จากหน้าแรก รายที่ยังไม่มีระดับ ESI เรียงตามเวลารอ รายที่รอคัดกรองมีปุ่ม "คัดกรอง" ให้กดเริ่ม' },
        { label: 'ตรวจทานข้อมูลลงทะเบียน', roles: R, duration: 20, focus: F, screen: S(2, 'แบบคัดกรอง'),
          subtitle: 'ข้อมูลจากการลงทะเบียนติดมาให้ในแบบคัดกรอง ตรวจทานก่อน แล้วเลือกประเภทผู้ป่วย เช่น ฉุกเฉิน' },
        { label: 'Fast track (Stroke)', roles: R, duration: 14, focus: F, screen: S(3, 'Fast track'),
          subtitle: 'เปิด Fast track ที่ตรงกับอาการ เช่น Stroke แล้วระบุเวลาเริ่มมีอาการทุกครั้ง' },
        { label: 'สัญญาณชีพและ GCS', roles: R, duration: 21, focus: F, screen: S(4, 'สัญญาณชีพ'),
          subtitle: 'วัดสัญญาณชีพใหม่ตอนคัดกรอง หมุนเลือกค่า เช่น BP 176/98 แล้วประเมิน GCS (เช่น 15) ระดับความรู้สึกตัว (ตื่นดี) และระดับความปวด' },
        { label: 'ระดับ ESI และสรุปก่อนส่งตรวจ', roles: R, duration: 17, focus: F, screen: S(5, 'สรุปก่อนส่งตรวจ'),
          subtitle: 'Stroke STEMI และ Sepsis ได้ ESI อย่างน้อยระดับ 2 หน้าสรุปก่อนส่งตรวจรวมข้อมูลทั้งหมด ถ้ายังไม่มี ESI จะส่งตรวจไม่ได้' },
        { label: 'ส่งตรวจและออกจากคิว', roles: R, duration: 16.622, focus: F, screen: S(6, 'คิวตรวจรักษา'),
          subtitle: 'ยืนยันส่งตรวจ ผู้ป่วยเข้าคิวรอตรวจ จำนวนคิวคัดกรองลดลง แล้วเริ่มรายถัดไปจากรายที่รอนานที่สุด' },
      ],
    },
    summary: 'วงจรของคิวคัดกรอง: เปิดคิว → คัดกรอง → ส่งตรวจ → ออกจากคิว ทุกขั้นอยู่ในแท็บเล็ตเครื่องเดียว',
    where: { before: ['er-overview'], after: ['triage', 'doctor'] },
    sections: [
      { id: 'overview', title: 'ภาพรวม', blocks: [
        { type: 'p', text: 'พยาบาลคัดกรองเริ่มงานจาก **คิวคัดกรอง** เลือกผู้ป่วยที่รอ คัดกรองให้ครบ แล้วกด **ส่งตรวจ** ผู้ป่วยจะออกจากคิวคัดกรองไปอยู่ในคิวแพทย์ทันที' },
        { type: 'flow' },
        { type: 'callout', title: 'จำง่าย ๆ', text: 'ยังไม่มี ESI = เรียงตามเวลารอ และยังส่งตรวจไม่ได้ · Stroke, STEMI, Sepsis = ESI อย่างน้อย 2', tone: 'note' },
      ] },
      { id: 'steps', title: 'ขั้นตอนทีละจุด', blocks: [{ type: 'steps' }] },
      { id: 'faq', title: 'คำถามที่พบบ่อย', blocks: [
        { type: 'faq', items: [
          { roles: R, q: 'ทำไมกดส่งตรวจไม่ได้?', a: 'ต้องมีระดับ ESI ก่อน ระบบจึงจะให้ส่งตรวจ' },
          { roles: R, q: 'คิวเรียงลำดับอย่างไร?', a: 'รายที่มี ESI เรียงตามระดับความเร่งด่วน รายที่ยังไม่มี ESI เรียงตามเวลารอ' },
        ] },
      ] },
    ],
  };
})();
