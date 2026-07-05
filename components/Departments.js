export function initDepartments(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = `
    <section id="departments" style="padding: 2rem;">
      <h2>แผนกวิชาที่เปิดสอน</h2>
      <ul>
        <li><strong>ระดับ ปวช.:</strong> การบัญชี, การตลาด, คอมพิวเตอร์ธุรกิจ, ภาษาต่างประเทศ</li>
        <li><strong>ระดับ ปวศ.:</strong> การบัญชี, การตลาด, เทคโนโลยีสารสนเทศ, ธุรกิจค้าปลีก (ทวิภาคี)</li>
      </ul>
    </section>
  `;
}