export function initAbout(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = `
    <section id="about" style="padding: 2rem; background: #fff;">
      <h2>เกี่ยวกับวิทยาลัย</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 1rem;">
        <div><strong>ปรัชญา:</strong> <p>ความรู้ดี ทักษะเด่น เน้นคุณธรรม นำสังคม</p></div>
        <div><strong>วิสัยทัศน์:</strong> <p>เป็นผู้นำการอาชีวศึกษา ผลิตกำลังคนที่มีคุณภาพตอบสนองความต้องการของตลาดงาน</p></div>
        <div><strong>อัตลักษณ์:</strong> <p>บริการประทับใจ วินัยเปี่ยมล้น หุ่นสมาร์ท</p></div>
      </div>
    </section>
  `;
}