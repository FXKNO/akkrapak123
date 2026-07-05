"use client";

import { useState, useEffect } from "react";
import PageLayout from "@/components/PageLayout";
import HeroSection from "@/components/HeroSection";
import Shortcuts from "@/components/Shortcuts";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function Home() {
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLatestNews() {
      try {
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3);

        if (error) throw error;
        setLatestNews(data || []);
      } catch (err) {
        console.error("Error fetching news:", err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchLatestNews();
  }, []);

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
      {/* Hero Banner */}
      <HeroSection />

      {/* Shortcuts Grid */}
      <Shortcuts />

      {/* Latest News Section */}
      <section className="py-20 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-tcc-blue dark:text-tcc-gold">
                ข่าวเด่นน่าสนใจ
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
                ข่าวสารประชาสัมพันธ์ล่าสุด
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-tcc-blue dark:text-tcc-gold hover:underline cursor-pointer"
            >
              ดูข่าวสารทั้งหมด →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="animate-pulse flex flex-col space-y-4">
                  <div className="h-40 bg-zinc-200 dark:bg-zinc-800 rounded-2xl"></div>
                  <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4"></div>
                  <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : latestNews.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              ไม่มีข่าวสารประชาสัมพันธ์ในขณะนี้
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestNews.map((news) => (
                <article
                  key={news.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Graphic Header */}
                  <div className={`h-40 bg-gradient-to-r ${getCategoryColor(news.category)} p-6 flex flex-col justify-between text-white relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10 opacity-30 mix-blend-overlay"></div>
                    <div className="absolute right-[-10px] bottom-[-20px] text-white/10 font-heading font-black text-8xl select-none leading-none">
                      TCC
                    </div>
                    <span className="self-start px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md">
                      {news.category}
                    </span>
                    <span className="font-display font-medium text-xs tracking-wider opacity-85">
                      {new Date(news.created_at).toLocaleDateString("th-TH", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Body Text */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-lg text-zinc-900 dark:text-white line-clamp-2 group-hover:text-tcc-blue dark:group-hover:text-tcc-gold transition-colors">
                        {news.title}
                      </h3>
                      <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                        {news.content}
                      </p>
                    </div>
                    <Link
                      href={`/news/${news.id}`}
                      className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-tcc-blue dark:text-tcc-gold hover:underline mt-2 self-start cursor-pointer"
                    >
                      อ่านรายละเอียดข่าว →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
