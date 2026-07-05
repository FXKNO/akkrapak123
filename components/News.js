export function initNews(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  const newsList = [
    { id: 1, title: 'ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569', date: '5 ก.ค. 2569' },
    { id: 2, title: 'ข่าวกิจกรรมเปิดบ้านวิชาการ Open House TCC', date: '1 ก.ค. 2569' },
    { id: 3, title: 'ประกาศจัดซื้อจัดจ้างวัสดุฝึกฝนคอมพิวเตอร์', date: '28 มิ.ย. 2569' },
  ];

  const newsHtml = newsList.map(item => `
    <div style="border: 1px solid #ddd; padding: 15px; border-radius: 5px;">
      <h4>${item.title}</h4>
      <small style="color: #666;">${item.date}</small>
      <br><button style="margin-top: 10px; background: none; border: 1px solid #002060; cursor: pointer;">อ่านรายละเอียด</button>
    </div>
  `).join('');

  container.innerHTML = `
    <section id="news" style="padding: 2rem;">
      <h2>ข่าวประชาสัมพันธ์</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 1rem;">
        ${newsHtml}
      </div>
    </section>
  `;
}