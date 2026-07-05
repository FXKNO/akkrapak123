"use client";

import { useState, useEffect, use } from "react";
import PageLayout from "@/components/PageLayout";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function NewsDetailPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNewsDetail() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setNews(data);
      } catch (err) {
        console.error("Error fetching news detail:", err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchNewsDetail();
    }
  }, [id]);

  const getCategoryColor = (category) => {
    switch (category) {
      case "ประชาสัมพันธ์":
        return "from-blue-500 to-cyan-500";
      case "กิจกรรม":
        return "from-purple-500 to-indigo-500";
      case "จัดซื้อจัดจ้าง":
        return "from-amber-500 to-orange-500";
      default:
        return "from-slate-500 to-slate-600";
    }
  };

  return (
    <PageLayout>
      <section className="py-16 bg-slate-50 dark:bg-zinc-900/10 min-h-[70vh] flex flex-col justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Back button */}
          <div className="mb-6">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-zinc-500 hover:text-tcc-blue dark:hover:text-tcc-gold transition-colors"
            >
              <svg className="w-5 h-5 transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <span>ย้อนกลับไปหน้าข่าวสาร</span>
            </Link>
          </div>

          {loading ? (
            <div className="animate-pulse space-y-6 p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
              <div className="h-40 bg-zinc-200 dark:bg-zinc-800 rounded-2xl"></div>
              <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4"></div>
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full"></div>
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6"></div>
            </div>
          ) : !news ? (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/50 dark:border-zinc-800">
              <span className="text-4xl">⚠️</span>
              <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white mt-4">
                ไม่พบข่าวสารที่ท่านค้นหา
              </h3>
              <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                ข่าวดังกล่าวอาจไม่มีอยู่จริงหรือถูกลบออกจากระบบแล้ว
              </p>
            </div>
          ) : (
            <article className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm border border-zinc-200/50 dark:border-zinc-800 animate-scale-in">
              {/* Graphic Banner */}
              <div className={`p-8 sm:p-12 bg-gradient-to-r ${getCategoryColor(news.category)} text-white relative`}>
                <div className="absolute inset-0 bg-black/10 opacity-30 mix-blend-overlay"></div>
                <div className="absolute right-[-10px] bottom-[-20px] text-white/10 font-heading font-black text-9xl select-none leading-none">
                  TCC
                </div>
                <span className="inline-block px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md">
                  {news.category}
                </span>
                <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl mt-4 leading-snug">
                  {news.title}
                </h1>
                <p className="font-display font-medium text-xs sm:text-sm mt-3 opacity-80">
                  เผยแพร่เมื่อ: {new Date(news.created_at).toLocaleDateString("th-TH", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>

              {/* Main Content Body */}
              <div className="p-8 sm:p-12 font-sans text-base text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line border-b border-zinc-150 dark:border-zinc-800">
                {news.content}
              </div>

              {/* File Attachment Section if exists */}
              {news.file_url && (
                <div className="p-8 sm:px-12 bg-slate-50 dark:bg-zinc-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">📎</span>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-white">เอกสารแนบประกอบประกาศ</h4>
                      <p className="font-sans text-xs text-zinc-400">ขนาดไฟล์อัปโหลดภายนอก (PDF / เอกสารการศึกษา)</p>
                    </div>
                  </div>
                  <a
                    href={news.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-tcc-blue hover:bg-tcc-blue-light text-white dark:bg-tcc-gold dark:hover:bg-tcc-gold-light dark:text-tcc-blue-dark font-heading font-bold text-xs shadow-md transition-all"
                  >
                    <span>ดาวน์โหลดไฟล์แนบ</span>
                    <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </a>
                </div>
              )}
            </article>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
