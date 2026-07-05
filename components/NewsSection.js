"use client";

import { useState } from "react";

export default function NewsSection() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedNews, setSelectedNews] = useState(null);

  const newsData = [
    {
      id: 1,
      title: "ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569",
      category: "academic",
      categoryLabel: "งานบริการวิชาการ",
      date: "05 ก.ค. 2569",
      summary: "เปิดรับสมัครนักศึกษาใหม่ทั้งระดับ ปวช. และ ปวศ. รอบโควตาและรอบทั่วไป สมัครเรียนออนไลน์ได้แล้ววันนี้",
      content: "วิทยาลัยพณิชยการธนบุรี มีความยินดีที่จะประกาศเปิดรับสมัครนักเรียนนักศึกษาใหม่ เพื่อเข้าศึกษาต่อในระดับประกาศนียบัตรวิชาชีพ (ปวช.) และระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวศ.) ประจำปีการศึกษา 2569\n\nสาขาวิชาที่เปิดรับสมัคร:\n- การบัญชี (Accounting)\n- การตลาด (Marketing)\n- คอมพิวเตอร์ธุรกิจ (Business Computer)\n- เทคโนโลยีสารสนเทศ (Information Technology)\n- ภาษาต่างประเทศธุรกิจ (Business Foreign Languages)\n\nกำหนดการรับสมัคร:\n1. รอบโควตาพิเศษ: ตั้งแต่วันนี้ - 31 มกราคม 2569\n2. รอบทั่วไป: ตั้งแต่วันที่ 1 กุมภาพันธ์ - 30 เมษายน 2569",
      accentColor: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "ข่าวกิจกรรมเปิดบ้านวิชาการ Open House TCC 2026",
      category: "activities",
      categoryLabel: "กิจกรรมวิทยาลัย",
      date: "01 ก.ค. 2569",
      summary: "ร่วมสัมผัสประสบการณ์จริง นิทรรศการนวัตกรรม และผลงานทางวิชาการของทุกแผนกวิชาในงาน Open House ประจำปี",
      content: "ขอเชิญชวนคณะครู นักเรียน นักศึกษา และผู้ปกครอง เข้าร่วมงานนิทรรศการเปิดบ้านวิชาการ TCC Open House 2026 ภายใต้แนวคิด \"อนาคตสร้างสรรค์ด้วยนวัตกรรมอาชีวศึกษา\"\n\nงานจะจัดขึ้นในวันที่ 15-16 พฤศจิกายน 2569 ณ อาคารอเนกประสงค์ วิทยาลัยพณิชยการธนบุรี",
      accentColor: "from-purple-500 to-indigo-500",
    },
    {
      id: 3,
      title: "ประกาศจัดซื้อจัดจ้างวัสดุฝึกคอมพิวเตอร์ประจำปี 2569",
      category: "procurement",
      categoryLabel: "จัดซื้อจัดจ้าง",
      date: "28 มิ.ย. 2569",
      summary: "วิทยาลัยมีความประสงค์ประกวดราคาซื้อครุภัณฑ์จัดหาชุดคอมพิวเตอร์สำหรับห้องปฏิบัติการการตลาดและการเขียนโปรแกรม",
      content: "ประกาศวิทยาลัยพณิชยการธนบุรี เรื่องประกวดราคาซื้อวัสดุฝึกคอมพิวเตอร์เพื่อการศึกษา ประจำปีงบประมาณ 2569 ด้วยวิธีประกวดราคาอิเล็กทรอนิกส์ (e-bidding)",
      accentColor: "from-amber-500 to-orange-500",
    },
    {
      id: 4,
      title: "วิทยาลัย TCC คว้ารางวัลชนะเลิศสิ่งประดิษฐ์ระดับชาติ",
      category: "activities",
      categoryLabel: "กิจกรรมวิทยาลัย",
      date: "24 มิ.ย. 2569",
      summary: "นักศึกษาสาขาเทคโนโลยีสารสนเทศ คว้ารางวัลเหรียญทองชนะเลิศ สิ่งประดิษฐ์ประเภทแอปพลิเคชันช่วยเหลือสังคมระดับชาติ",
      content: "วิทยาลัยพณิชยการธนบุรี ขอแสดงความยินดีกับทีมนักศึกษาสาขาเทคโนโลยีสารสนเทศที่คว้ารางวัลชนะเลิศอันดับหนึ่ง เหรียญทองประกวดสิ่งประดิษฐ์ของคนรุ่นใหม่ ประจำปีการศึกษา 2568 ระดับชาติ",
      accentColor: "from-emerald-500 to-teal-500",
    },
  ];

  const filteredNews = activeTab === "all" ? newsData : newsData.filter((item) => item.category === activeTab);

  return (
    <section id="news" className="py-16 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
              ข่าวสารประชาสัมพันธ์
            </h2>
            <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
              ติดตามข่าวการรับสมัคร ข่าวกิจกรรม และประกาศประกวดราคาของวิทยาลัยอย่างเป็นทางการ
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-1.5 md:pb-0 md:border-b-0">
            {[
              { id: "all", name: "ข่าวทั้งหมด" },
              { id: "academic", name: "วิชาการ" },
              { id: "activities", name: "กิจกรรม" },
              { id: "procurement", name: "จัดซื้อจัดจ้าง" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full font-heading font-medium text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-tcc-blue text-white dark:bg-tcc-gold dark:text-tcc-blue-dark shadow-md"
                    : "text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news) => (
            <article
              key={news.id}
              className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`h-40 bg-gradient-to-r ${news.accentColor} p-6 flex flex-col justify-between text-white relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 opacity-30 mix-blend-overlay"></div>
                <div className="absolute right-[-10px] bottom-[-20px] text-white/10 font-heading font-black text-8xl select-none leading-none">
                  TCC
                </div>
                <span className="self-start px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md">
                  {news.categoryLabel}
                </span>
                <span className="font-display font-medium text-xs tracking-wider opacity-85">
                  {news.date}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-lg text-zinc-900 dark:text-white line-clamp-2 group-hover:text-tcc-blue dark:group-hover:text-tcc-gold transition-colors">
                    {news.title}
                  </h3>
                  <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                    {news.summary}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedNews(news)}
                  className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-tcc-blue dark:text-tcc-gold hover:underline mt-2 self-start cursor-pointer"
                >
                  อ่านรายละเอียดข่าว →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Details Modal Overlay */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/50 dark:border-zinc-800 animate-scale-in max-h-[85vh] flex flex-col">
            <div className={`p-8 bg-gradient-to-r ${selectedNews.accentColor} text-white relative`}>
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md">
                {selectedNews.categoryLabel}
              </span>
              <h3 className="font-heading font-bold text-2xl mt-4 leading-snug">
                {selectedNews.title}
              </h3>
              <p className="font-display font-medium text-xs mt-2 opacity-80">
                เผยแพร่เมื่อ: {selectedNews.date}
              </p>
            </div>
            <div className="p-8 overflow-y-auto flex-1 font-sans text-base text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
              {selectedNews.content}
            </div>
            <div className="p-6 bg-slate-50 dark:bg-zinc-800/40 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <button
                onClick={() => setSelectedNews(null)}
                className="px-6 py-2.5 rounded-full bg-zinc-200 hover:bg-zinc-300 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 font-heading font-semibold text-sm transition-colors cursor-pointer"
              >
                ปิดหน้าต่างนี้
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
