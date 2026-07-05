"use client";

import { useState, useEffect } from "react";
import PageLayout from "@/components/PageLayout";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function NewsPage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchNews() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setNewsList(data || []);
      } catch (err) {
        console.error("Error fetching news:", err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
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

  const filteredNews = newsList.filter((news) => {
    const matchesCategory = activeTab === "all" || news.category === activeTab;
    const matchesSearch =
      news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      news.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageLayout>
      <section className="py-16 bg-slate-50 dark:bg-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="space-y-4 mb-12 text-center sm:text-left">
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
              ข่าวสารประชาสัมพันธ์ทั้งหมด
            </h1>
            <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
              ติดตามข่าวสารความเคลื่อนไหว ประกาศ กิจกรรม และข่าวจัดซื้อจัดจ้างอย่างเป็นทางการของวิทยาลัยพณิชยการธนบุรี
            </p>
          </div>

          {/* Controls: Tabs & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-6 border-b border-zinc-200/50 dark:border-zinc-800/80">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", name: "ข่าวทั้งหมด" },
                { id: "ประชาสัมพันธ์", name: "งานประชาสัมพันธ์" },
                { id: "กิจกรรม", name: "ข่าวกิจกรรม" },
                { id: "จัดซื้อจัดจ้าง", name: "ข่าวจัดซื้อจัดจ้าง" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4.5 py-2 rounded-full font-heading font-semibold text-xs sm:text-sm transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-tcc-blue text-white dark:bg-tcc-gold dark:text-tcc-blue-dark shadow-sm"
                      : "text-zinc-500 hover:bg-zinc-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาหัวข้อ หรือ เนื้อหาข่าว..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
              />
            </div>
          </div>

          {/* News List Rendering */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="animate-pulse flex flex-col space-y-4">
                  <div className="h-40 bg-zinc-200 dark:bg-zinc-800 rounded-2xl"></div>
                  <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4"></div>
                  <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
              <span className="text-4xl">🔎</span>
              <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white mt-4">
                ไม่พบข่าวสารที่ค้นหา
              </h3>
              <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                ลองตรวจสอบตัวสะกด หรือคำค้นหาอื่นๆ อีกครั้ง
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
              {filteredNews.map((news) => (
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
