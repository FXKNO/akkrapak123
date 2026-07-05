"use client";

export default function Footer() {
  const links = [
    {
      title: "ลิงก์ภายใน",
      items: [
        { name: "หน้าแรก", href: "#hero" },
        { name: "เกี่ยวกับวิทยาลัย", href: "#about" },
        { name: "ข่าวสารประชาสัมพันธ์", href: "#news" },
        { name: "หลักสูตรแผนกวิชา", href: "#departments" },
        { name: "รายชื่อคณะครู", href: "#personnel" },
      ],
    },
    {
      title: "บริการออนไลน์",
      items: [
        { name: "ระบบลงทะเบียนเรียน", href: "#" },
        { name: "ระบบเรียนออนไลน์ LMS", href: "#" },
        { name: "ฐานข้อมูลห้องสมุด", href: "#" },
        { name: "คู่มือนักศึกษาและระเบียบการ", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-tcc-blue-dark text-zinc-300 font-sans border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Logo & Info Block */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-tcc-gold text-tcc-blue-dark flex items-center justify-center font-heading font-extrabold text-base">
                TCC
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-sm tracking-wide text-white">
                  วิทยาลัยพณิชยการธนบุรี
                </span>
                <span className="text-[9px] text-zinc-400 font-display font-medium tracking-wider uppercase">
                  Thonburi Commercial College
                </span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              สถาบันการศึกษาเพื่ออาชีพชั้นนำ ตระหนักถึงความสำคัญของการเรียนรู้ตลอดชีวิต 
              มุ่งเน้นความเป็นมืออาชีพ ปลูกฝังคุณธรรมเพื่อความยั่งยืนของสังคมไทย
            </p>
            {/* Social Media Links */}
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-tcc-gold hover:text-tcc-blue-dark flex items-center justify-center transition-colors text-white" aria-label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-tcc-gold hover:text-tcc-blue-dark flex items-center justify-center transition-colors text-white" aria-label="YouTube">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.53 3.545 12 3.545 12 3.545s-7.53 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.022 0 12 0 12s0 3.978.502 5.837a3.003 3.003 0 002.11 2.11c1.858.508 9.388.508 9.388.508s7.53 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.978 24 12 24 12s0-3.978-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-tcc-gold hover:text-tcc-blue-dark flex items-center justify-center transition-colors text-white" aria-label="Line">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {links.map((col, idx) => (
            <div key={idx} className="space-y-4 md:pl-6">
              <h4 className="font-heading font-bold text-sm text-white tracking-wide uppercase">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.items.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a href={link.href} className="font-sans text-xs text-zinc-400 hover:text-tcc-gold transition-colors duration-200">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Details Quick View */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm text-white tracking-wide uppercase">
              ข้อมูลการติดต่อ
            </h4>
            <div className="space-y-2 font-sans text-xs text-zinc-400 leading-relaxed">
              <p>📍 วิทยาลัยพณิชยการธนบุรี</p>
              <p>262 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพฯ 10600</p>
              <p>📞 โทร: 02-412-1404</p>
              <p>✉️ อีเมล: info@tcc.ac.th</p>
            </div>
          </div>
        </div>

        {/* Copyright and Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-zinc-500">
          <p>© 2026 วิทยาลัยพณิชยการธนบุรี (TCC). สงวนลิขสิทธิ์ทั้งหมด</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-300">นโยบายความเป็นส่วนตัว</a>
            <span className="text-zinc-800">|</span>
            <a href="#" className="hover:text-zinc-300">ข้อกำหนดการใช้งาน</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
