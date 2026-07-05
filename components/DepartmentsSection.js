"use client";

export default function DepartmentsSection() {
  const [levelTab, setLevelTab] = require("react").useState("pvw");

  const pvwMajors = [
    {
      name: "สาขางานการบัญชี",
      engName: "Accounting",
      description: "เน้นเรียนรู้ระบบบัญชีเบื้องต้น การจัดเก็บรวบรวมเอกสารทางการเงิน การจัดทำบัญชีภาษีอากร และการใช้โปรแกรมบัญชีสำเร็จรูปขั้นพื้นฐาน",
      jobs: ["ผู้ช่วยพนักงานบัญชี", "พนักงานการเงิน", "เสมียนคลังสินค้า", "พนักงานธนาคาร"],
      features: ["หลักสูตรตรงความต้องการตลาด", "ฝึกปฏิบัติโปรแกรมบัญชีจริง", "มีห้องปฏิบัติการบัญชีจำลอง"],
      icon: "📊",
    },
    {
      name: "สาขางานการตลาด",
      engName: "Marketing",
      description: "ศึกษาพื้นฐานการค้าและการจัดจำหน่าย การสื่อสารตราสินค้า การใช้จิตวิทยาการโน้มน้าวใจลูกค้า และทักษะการเจรจาต่อรองทางธุรกิจ",
      jobs: ["ตัวแทนฝ่ายขาย", "พนักงานจัดแสดงสินค้า", "ผู้ช่วยดูแลฝ่ายโฆษณา", "ผู้จัดทำสื่อคอนเทนต์"],
      features: ["เรียนรู้ผ่านเคสจริง", "ฝึกนำเสนองานขายจริง", "พัฒนาบุคลิกภาพการเจรจา"],
      icon: "📣",
    },
    {
      name: "สาขางานคอมพิวเตอร์ธุรกิจ",
      engName: "Business Computer",
      description: "เน้นการใช้งานคอมพิวเตอร์สำนักงาน การพัฒนาสื่อมัลติมีเดีย การดูแลระบบเครือข่ายเบื้องต้น และโครงสร้างข้อมูลทางธุรกิจดิจิทัล",
      jobs: ["เจ้าหน้าที่สนับสนุนไอที", "พนักงานคีย์ข้อมูล", "ผู้ดูแลระบบฐานข้อมูลเบื้องต้น", "ช่างซ่อมบำรุงคอมพิวเตอร์"],
      features: ["ทักษะพิมพ์สัมผัสยอดเยี่ยม", "ความรู้ Microsoft Office ระดับสูง", "พื้นฐานการออกแบบกราฟิก"],
      icon: "💻",
    },
    {
      name: "สาขางานภาษาต่างประเทศธุรกิจ",
      engName: "Business Foreign Languages",
      description: "มุ่งเรียนรู้ทักษะภาษาอังกฤษและภาษาจีนเพื่อใช้ในการค้า การตอบโต้จดหมายธุรกิจ การต้อนรับลูกค้า และการสื่อสารข้ามวัฒนธรรม",
      jobs: ["พนักงานต้อนรับลูกค้าต่างชาติ", "เลขานุการประสานงานต่างประเทศ", "เจ้าหน้าที่ฝ่ายนำเข้า-ส่งออก"],
      features: ["เรียนกับครูต่างชาติโดยตรง", "ฝึกฝนการเขียนจดหมายโต้ตอบ", "จำลองการต้อนรับในธุรกิจจริง"],
      icon: "🗣️",
    },
  ];

  const pvsMajors = [
    {
      name: "สาขาวิชาการบัญชี",
      engName: "Advanced Accounting",
      description: "มุ่งเน้นการตรวจสอบบัญชี การวิเคราะห์งบการเงินขั้นสูง การจัดทำบัญชีต้นทุนอุตสาหกรรม และการให้คำปรึกษาภาษีอากรธุรกิจขนาดใหญ่",
      jobs: ["พนักงานบัญชีอาวุโส", "ผู้ช่วยผู้สอบบัญชีภาษีอากร", "ที่ปรึกษาวางแผนภาษี", "นักวิเคราะห์งบการเงิน"],
      features: ["รองรับการสอบขึ้นทะเบียนผู้ทำบัญชี", "ฝึกโปรแกรมบัญชีระดับ Enterprise ERP", "มีสหกิจศึกษาในสำนักงานตรวจสอบบัญชี"],
      icon: "💸",
    },
    {
      name: "สาขาวิชาการตลาดดิจิทัล",
      engName: "Digital Marketing & Analytics",
      description: "ศึกษาเจาะลึกการตลาดบนโซเชียลมีเดีย การยิงโฆษณา (Ads Optimization) การวิเคราะห์พฤติกรรมลูกค้าผ่าน Data และการวางกลยุทธ์แบรนด์เชิงดิจิทัล",
      jobs: ["นักการตลาดดิจิทัล", "Content Creator / Copywriter", "Social Media Admin", "Digital Ads Optimizer"],
      features: ["ทำแคมเปญโฆษณาจริงพร้อมงบประมาณ", "วิเคราะห์ Data ผ่านเครื่องมือทันสมัย", "สร้างพอร์ตโฟลิโอธุรกิจด้วยตนเอง"],
      icon: "🚀",
    },
    {
      name: "สาขาวิชาเทคโนโลยีสารสนเทศ",
      engName: "Information Technology (Web & App Development)",
      description: "เน้นวิชาการพัฒนาเว็บไซต์และแอปพลิเคชันมือถือ การจัดการฐานข้อมูลขนาดใหญ่ (DBMS) การดูแลระบบคลาวด์คอมพิวติ้ง และระบบรักษาความปลอดภัยเครือข่าย",
      jobs: ["Web Developer / Frontend Developer", "IT Support Analyst", "Network Engineer", "Database Administrator"],
      features: ["เรียนการเขียนโค้ด Full-stack", "เน้นลงมือปฏิบัติโครงงานโปรเจ็กต์", "ได้รับประกาศนียบัตรมาตรฐานไอที"],
      icon: "⚙️",
    },
    {
      name: "สาขาวิชาธุรกิจค้าปลีกสมัยใหม่ (ทวิภาคี)",
      engName: "Modern Retail Management (DVT)",
      description: "หลักสูตรร่วมกับบริษัทค้าปลีกชั้นนำ เรียนรู้พร้อมฝึกงานจริงในสถานประกอบการ รับเบี้ยเลี้ยงและโอกาสเข้าทำงานทันทีหลังเรียนจบ",
      jobs: ["ผู้จัดการร้านค้าปลีกฝึกหัด", "หัวหน้าแผนกจัดซื้อ", "ฝ่ายบริหารคลังสินค้าส่งออก", "เจ้าหน้าที่ควบคุมคุณภาพสินค้า"],
      features: ["เรียนฟรี มีรายได้ระหว่างเรียน (ทวิภาคี)", "รับการบรรจุเข้าทำงานทันทีหลังจบ", "ฝึกทักษะการบริหารร้านค้า 360 องศา"],
      icon: "🛒",
    },
  ];

  const currentMajors = levelTab === "pvw" ? pvwMajors : pvsMajors;

  return (
    <section id="departments" className="py-16 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
            หลักสูตรและสาขางานที่เปิดสอน
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            ค้นหาหลักสูตรการศึกษาที่ตรงใจเพื่อปูเส้นทางสู่อาชีพที่มั่นคงในอนาคต
          </p>
          <div className="inline-flex rounded-xl p-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
            <button
              onClick={() => setLevelTab("pvw")}
              className={`px-6 py-2.5 rounded-lg font-heading font-semibold text-sm transition-all duration-300 ${
                levelTab === "pvw"
                  ? "bg-white text-tcc-blue dark:bg-zinc-800 dark:text-tcc-gold shadow-sm"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              ระดับ ปวช. (ประกาศนียบัตรวิชาชีพ)
            </button>
            <button
              onClick={() => setLevelTab("pvs")}
              className={`px-6 py-2.5 rounded-lg font-heading font-semibold text-sm transition-all duration-300 ${
                levelTab === "pvs"
                  ? "bg-white text-tcc-blue dark:bg-zinc-800 dark:text-tcc-gold shadow-sm"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              ระดับ ปวศ. (ประกาศนียบัตรวิชาชีพชั้นสูง)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {currentMajors.map((major, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-slate-50 dark:bg-zinc-900/40 border border-zinc-200/40 dark:border-zinc-800/60 flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow group"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center text-2xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                    {major.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white group-hover:text-tcc-blue dark:group-hover:text-tcc-gold transition-colors">
                      {major.name}
                    </h3>
                    <p className="font-display text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                      {major.engName}
                    </p>
                  </div>
                </div>
                <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {major.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {major.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="px-2.5 py-1 rounded-md text-[10px] font-sans font-medium bg-tcc-blue/5 text-tcc-blue dark:bg-tcc-gold/10 dark:text-tcc-gold-light border border-tcc-blue/10 dark:border-tcc-gold/10"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-zinc-200/50 dark:border-zinc-800/60 space-y-2">
                <h4 className="font-heading font-semibold text-xs text-zinc-400 uppercase tracking-wide">
                  แนวทางการประกอบอาชีพ (Career Paths)
                </h4>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {major.jobs.map((job, jIdx) => (
                    <span key={jIdx} className="font-sans text-xs text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-tcc-blue dark:bg-tcc-gold"></span>
                      {job}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
