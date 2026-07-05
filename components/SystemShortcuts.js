export function initSystemShortcuts(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  const systems = ['ระบบ ศธ.02', 'ระบบ e-Learning', 'ห้องสมุดออนไลน์', 'ระบบลงทะเบียน'];
  const shortcutsHtml = systems.map(sys => `
    <a href="#" style="padding: 15px 25px; background: #fff; border-radius: 5px; text-decoration: none; color: #002060; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">${sys}</a>
  `).join('');

  container.innerHTML = `
    <section style="padding: 2rem; background: #e6edf5; text-align: center;">
      <h3>ทางลัดระบบสารสนเทศ</h3>
      <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-top: 1rem;">
        ${shortcutsHtml}
      </div>
    </section>
  `;
}