"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", contact: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-16 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
            ติดต่อสอบถามข้อมูล
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            หากมีข้อสงสัยเกี่ยวกับหลักสูตร กำหนดการรับสมัคร หรือข้อมูลบริการอื่นๆ 
            สามารถส่งข้อความติดต่อฝ่ายบริการทะเบียนหรือแอดมินของวิทยาลัยได้ทันที
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/60">
                <span className="text-2xl">📍</span>
                <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-white mt-3">ที่อยู่วิทยาลัย</h4>
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  262 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพฯ 10600
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/60">
                <span className="text-2xl">📞</span>
                <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-white mt-3">เบอร์โทรศัพท์</h4>
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  02-412-1404<br />
                  โทรสาร: 02-412-8874
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/60">
                <span className="text-2xl">✉️</span>
                <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-white mt-3">อีเมลติดต่อ</h4>
                <p className="font-display text-xs text-tcc-blue dark:text-tcc-gold mt-1 hover:underline truncate">
                  info@tcc.ac.th<br />
                  admin@tcc.ac.th
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-slate-50 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/60 space-y-5 relative overflow-hidden">
              <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white mb-2">
                ส่งข้อความถึงเรา
              </h3>

              {isSubmitted && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-sm font-sans flex items-center gap-2 animate-scale-in">
                  <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>ส่งข้อความสำเร็จแล้ว! เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุด</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                    ชื่อ-นามสกุลของคุณ *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                    placeholder="สมชาย มุ่งมั่น"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                    เบอร์โทรศัพท์ หรือ อีเมล *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                    placeholder="089-XXXXXXX หรือ somchay@mail.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                  หัวข้อเรื่อง
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                  placeholder="สอบถามเกี่ยวกับการสมัครเรียน ปวช."
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                  ข้อความของคุณ *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow resize-none"
                  placeholder="พิมพ์ข้อความที่นี่..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-tcc-blue hover:bg-tcc-blue-light text-white dark:bg-tcc-gold dark:hover:bg-tcc-gold-light dark:text-tcc-blue-dark font-heading font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white dark:text-tcc-blue-dark" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>กำลังส่งข้อความ...</span>
                  </>
                ) : (
                  <span>ส่งข้อความติดต่อ</span>
                )}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 w-full space-y-4">
            <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white">
              แผนที่วิทยาลัย
            </h3>
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-zinc-200/50 dark:border-zinc-800/80 bg-zinc-100 aspect-square sm:aspect-video lg:aspect-square">
              <iframe
                title="Thonburi Commercial College Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d3875.922091460592!2d100.47271447604558!3d13.72314549798031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e298642145b2ad%3A0xeab50d4f3b7d159f!2sThonburi%20Commercial%20College!5e0!3m2!1sen!2sth!4v1719999999999!5m2!1sen!2sth"
                className="absolute inset-0 w-full h-full border-none"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
