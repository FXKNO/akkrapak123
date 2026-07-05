"use client";

export default function AboutSection() {
  const values = [
    {
      title: "ปรัชญา (Philosophy)",
      desc: "ความรู้ดี ทักษะเด่น เน้นคุณธรรม นำสังคม",
      icon: "💡",
      bgColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "วิสัยทัศน์ (Vision)",
      desc: "เป็นผู้นำการอาชีวศึกษา ผลิตกำลังคนที่มีคุณภาพตอบสนองความต้องการของตลาดงาน",
      icon: "🎯",
      bgColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    },
    {
      title: "อัตลักษณ์ (Identity)",
      desc: "บริการประทับใจ วินัยเปี่ยมล้น หุ่นสมาร์ท",
      icon: "🌟",
      bgColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
  ];

  const timeline = [
    {
      year: "พ.ศ. 2500",
      title: "ก่อตั้งโรงเรียนพณิชยการธนบุรี",
      desc: "เริ่มต้นเปิดการสอนหลักสูตรพณิชยกรรมระดับต้น เพื่อป้อนบุคลากรสู่ธุรกิจการค้าแถบฝั่งธนบุรี",
    },
    {
      year: "พ.ศ. 2518",
      title: "ยกระดับเป็นวิทยาลัย",
      desc: "เปลี่ยนชื่อสถานศึกษาเป็น 'วิทยาลัยพณิชยการธนบุรี' และขยายหลักสูตรวิชาชีพระดับสูง (ปวศ.)",
    },
    {
      year: "พ.ศ. 2542",
      title: "บูรณาการแผนกคอมพิวเตอร์และธุรกิจ",
      desc: "เปิดสอนสาขาคอมพิวเตอร์ธุรกิจและเทคโนโลยีสารสนเทศ รองรับกระแสยุคทองของคอมพิวเตอร์และอินเทอร์เน็ต",
    },
    {
      year: "ปัจจุบัน",
      title: "ก้าวสู่สถาบันอาชีวศึกษาดิจิทัล",
      desc: "ยกระดับการเรียนการสอนด้วยการนำเทคโนโลยี AI, วิเคราะห์ข้อมูล และการตลาดดิจิทัลเข้ามาในหลักสูตรระดับสากล",
    },
  ];

  return (
    <section id="about" className="py-16 bg-slate-50 dark:bg-zinc-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
            เกี่ยวกับวิทยาลัยพณิชยการธนบุรี
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            ประวัติการก่อตั้งอันยาวนาน ปรัชญาการศึกษา และวิสัยทัศน์ที่มุ่งมั่นสร้างทรัพยากรบุคคลที่มีคุณภาพสูงสุด
          </p>
        </div>

        {/* Philosophy / Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/50 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center space-y-4"
            >
              <div className={`w-14 h-14 rounded-2xl ${item.bgColor} flex items-center justify-center text-3xl shadow-inner`}>
                {item.icon}
              </div>
              <h3 className="font-heading font-bold text-xl text-zinc-950 dark:text-white">
                {item.title}
              </h3>
              <p className="font-sans text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline Component */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="font-heading font-bold text-2xl text-zinc-900 dark:text-white mb-2">
              ประวัติความเป็นมาและก้าวสำคัญ
            </h3>
            <div className="w-16 h-1 bg-tcc-blue dark:bg-tcc-gold mx-auto rounded-full"></div>
          </div>

          <div className="relative border-l border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto pl-6 sm:pl-8 space-y-10 py-4">
            {timeline.map((event, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute left-[-31px] sm:left-[-39px] top-1 w-5 h-5 rounded-full border-4 border-slate-50 dark:border-zinc-900 bg-tcc-blue dark:bg-tcc-gold group-hover:scale-125 transition-transform duration-300 shadow-md"></div>
                <div className="space-y-2">
                  <span className="font-display font-extrabold text-sm sm:text-base text-tcc-blue dark:text-tcc-gold tracking-wide">
                    {event.year}
                  </span>
                  <h4 className="font-heading font-bold text-lg text-zinc-950 dark:text-white">
                    {event.title}
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
