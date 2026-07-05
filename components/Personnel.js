export function initPersonnel(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = `
    <section id="personnel" style="padding: 2rem; background: #f9f9f9;">
      <h2>บุคลากรวิทยาลัย</h2>
      <div style="margin-top: 1rem;">
        <h3>👨‍💼 ฝ่ายบริหาร</h3>
        <p>ผู้อำนวยการวิทยาลัยพณิชยการธนบุรี และคณะรองผู้อำนวยการ 4 ฝ่าย</p>
        <h3>👩‍🏫 ฝ่ายวิชาการ (คณะครู)</h3>
        <p>คณะครูอาจารย์ประจำแผนกวิชาการบัญชี, การตลาด, คอมพิวเตอร์ธุรกิจ และสามัญสัมพันธ์</p>
      </div>
    </section>
  `;
}