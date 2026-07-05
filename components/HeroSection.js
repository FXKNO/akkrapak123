"use client";

export default function Hero() {
  const stats = [
    { value: "65+", label: "ปีที่เปิดสอนมาอย่างยาวนาน" },
    { value: "2,500+", label: "นักเรียนนักศึกษาปัจจุบัน" },
    { value: "150+", label: "สถานประกอบการภาคีเครือข่าย" },
    { value: "98%", label: "อัตราการได้งานทำและศึกษาต่อ" },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-br from-tcc-blue-dark via-tcc-blue to-tcc-blue-light text-white"
    >
      {/* Decorative Background Shapes */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-tcc-gold filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-white filter blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 animate-fade-in-up">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-tcc-gold/20 text-tcc-gold-light border border-tcc-gold/30">
              <span className="w-2 h-2 rounded-full bg-tcc-gold animate-ping"></span>
              เปิดรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569 แล้ววันนี้!
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
              สถาบันอาชีวศึกษาชั้นนำ
              <br />
              <span className="text-tcc-gold">วิทยาลัยพณิชยการธนบุรี</span>
            </h1>
            <p className="font-sans text-lg text-zinc-300 max-w-xl leading-relaxed">
              มุ่งมั่นพัฒนากำลังคนสายอาชีพสู่มาตรฐานสากล ด้วยเทคโนโลยีที่ทันสมัย 
              คุณธรรมนำความรู้ และตอบสนองความต้องการของตลาดงานยุคดิจิทัล
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="bg-tcc-gold hover:bg-tcc-gold-light text-tcc-blue-dark font-heading font-bold text-base px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-tcc-gold/20 hover:-translate-y-0.5 text-center"
              >
                สมัครเรียนออนไลน์
              </a>
              <a
                href="#departments"
                className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white font-heading font-bold text-base px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-center"
              >
                หลักสูตรการศึกษา
              </a>
            </div>
          </div>

          {/* Visual Element / Logo representation */}
          <div className="lg:col-span-5 flex justify-center animate-scale-in">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-tcc-gold/30 animate-[spin_40s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-white/20 animate-[spin_20s_linear_infinite_reverse]"></div>
              <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-tcc-blue-dark to-tcc-blue shadow-2xl flex flex-col items-center justify-center p-8 border border-white/10 glass-effect">
                <div className="w-20 h-20 rounded-full bg-tcc-gold flex items-center justify-center text-tcc-blue-dark text-4xl font-heading font-extrabold shadow-lg mb-4">
                  TCC
                </div>
                <span className="font-heading font-bold text-xl text-center text-white tracking-wide">
                  พณิชยการธนบุรี
                </span>
                <span className="font-sans text-xs text-zinc-300 mt-1 uppercase tracking-wider text-center">
                  Est. 1957
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Block */}
        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white/5 dark:bg-black/35 rounded-3xl p-8 backdrop-blur-md border border-white/10">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="text-center flex flex-col justify-center space-y-2 border-r last:border-0 border-white/10"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-tcc-gold tracking-tight">
                {stat.value}
              </div>
              <div className="font-sans text-xs sm:text-sm text-zinc-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
