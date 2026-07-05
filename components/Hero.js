export function initHero(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = `
    <section id="hero" style="padding: 4rem 2rem; background: #f0f4f8; text-align: center;">
      <h1>ยินดีต้อนรับสู่ วิทยาลัยพณิชยการธนบุรี</h1>
      <p>มุ่งมั่นพัฒนาการศึกษา ผลิตบุคลากรสายอาชีพสู่มาตรฐานสากล</p>
      <button style="padding: 10px 20px; background: #002060; color: #fff; border: none; cursor: pointer;">สมัครเรียนที่นี่</button>
    </section>
  `;
}