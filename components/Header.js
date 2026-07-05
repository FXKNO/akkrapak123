export function initHeader(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;
  
  container.innerHTML = `
    <header style="padding: 1rem; background: #002060; color: #fff; display: flex; justify-content: space-between; align-items: center;">
      <div style="font-weight: bold;">วิทยาลัยพณิชยการธนบุรี (TCC)</div>
      <nav style="display: flex; gap: 15px;">
        <a href="#hero" style="color: #fff; text-decoration: none;">หน้าแรก</a>
        <a href="#about" style="color: #fff; text-decoration: none;">เกี่ยวกับเรา</a>
        <a href="#news" style="color: #fff; text-decoration: none;">ข่าวประชาสัมพันธ์</a>
        <a href="#personnel" style="color: #fff; text-decoration: none;">บุคลากร</a>
        <a href="#departments" style="color: #fff; text-decoration: none;">แผนกวิชา</a>
        <a href="#contact" style="color: #fff; text-decoration: none;">ติดต่อเรา</a>
      </nav>
    </header>
  `;
}