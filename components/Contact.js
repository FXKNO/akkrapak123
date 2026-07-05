export function initContact(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = `
    <footer id="contact" style="padding: 2rem; background: #111; color: #fff; margin-top: 2rem;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
        <div>
          <h3>ติดต่อเรา</h3>
          <p>วิทยาลัยพณิชยการธนบุรี</p>
          <p>เลขที่ 262 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพฯ 10600</p>
          <p>โทร: 02-XXX-XXXX</p>
        </div>
        <div>
          <h3>แผนที่วิทยาลัย</h3>
          <div style="width: 100%; height: 120px; background: #333; display: flex; align-items: center; justify-content: center;">
            [Google Maps Embed Space]
          </div>
        </div>
      </div>
      <div style="text-align: center; margin-top: 2rem; border-top: 1px solid #333; padding-top: 1rem;">
        <small>© 2026 Thonburi Commercial College. All Rights Reserved.</small>
      </div>
    </footer>
  `;
}