"use client";

export default function Shortcuts() {
  const shortcuts = [
    {
      title: "ระบบ ศธ.02",
      description: "ระบบบริหารจัดการสถานศึกษา ตรวจสอบข้อมูลประวัตินักเรียนและผลการเรียน",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      color: "from-blue-500 to-indigo-600",
      url: "#",
    },
    {
      title: "ระบบ e-Learning (LMS)",
      description: "เข้าสู่ห้องเรียนออนไลน์ บทเรียนดิจิทัล และส่งงานส่งการบ้านผ่านระบบ LMS",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: "from-purple-500 to-pink-600",
      url: "#",
    },
    {
      title: "ห้องสมุดออนไลน์ (E-Library)",
      description: "สืบค้นหนังสือ วารสารวิชาการ และเข้าถึงแหล่งการเรียนรู้ออนไลน์ของวิทยาลัย",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      ),
      color: "from-emerald-500 to-teal-600",
      url: "#",
    },
    {
      title: "ระบบลงทะเบียนเรียน (REG)",
      description: "ลงทะเบียนเรียนรายภาคเรียน ชำระเงินค่าลงทะเบียน และตรวจสอบตารางสอบ",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "from-amber-500 to-orange-600",
      url: "#",
    },
  ];

  return (
    <section className="py-16 bg-slate-50 dark:bg-zinc-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
            ระบบสารสนเทศภายในวิทยาลัย
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            เข้าถึงทางลัดการใช้งานระบบสารสนเทศและการเรียนรู้ออนไลน์สำหรับคณาจารย์และนักศึกษา
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {shortcuts.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/50 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >
              <div
                className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${item.color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-300 rounded-bl-full`}
              />
              <div className="space-y-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-md transform group-hover:scale-110 transition-transform duration-300`}
                >
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-semibold text-lg text-zinc-950 dark:text-white group-hover:text-tcc-blue dark:group-hover:text-tcc-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-1.5 font-heading text-xs font-semibold text-tcc-blue dark:text-tcc-gold">
                <span>เข้าใช้งานระบบ</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
