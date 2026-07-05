"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newsList, setNewsList] = useState([]);
  const [actionLoading, setActionLoading] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function checkAuthAndFetch() {
      try {
        setLoading(true);
        const { data: { session: activeSession } } = await supabase.auth.getSession();
        if (!activeSession) {
          router.push("/admin/login");
          return;
        }
        setSession(activeSession);

        // Fetch news list
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setNewsList(data || []);
      } catch (err) {
        console.error("Error in admin setup:", err.message);
      } finally {
        setLoading(false);
      }
    }
    checkAuthAndFetch();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("คุณต้องการลบข่าวสารประชาสัมพันธ์ชิ้นนี้ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้")) return;

    setActionLoading(id);
    try {
      const { error } = await supabase
        .from("news")
        .delete()
        .eq("id", id);

      if (error) throw error;
      setNewsList(newsList.filter(item => item.id !== id));
    } catch (err) {
      alert("เกิดข้อผิดพลาดในการลบข้อมูล: " + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="w-12 h-12 rounded-full bg-tcc-blue dark:bg-tcc-gold flex items-center justify-center font-heading font-extrabold text-xl text-white dark:text-tcc-blue-dark">TCC</div>
          <span className="font-sans text-sm text-zinc-500">กำลังตรวจสอบสิทธิ์ผู้ใช้งาน...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-55 dark:bg-zinc-950/20 font-sans">
      {/* Top Navbar for Admin */}
      <nav className="bg-tcc-blue dark:bg-zinc-900 text-white py-4 shadow-md px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading font-bold text-lg">TCC System Panel</span>
            <span className="px-2 py-0.5 rounded text-[10px] bg-white/20 uppercase tracking-widest font-extrabold">Admin</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-xs text-zinc-300">
              ผู้ใช้งาน: {session?.user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-heading font-bold text-xs transition-colors shadow-sm cursor-pointer"
            >
              ออกจากระบบ
            </button>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-zinc-900 dark:text-white">
              จัดการข่าวสารประชาสัมพันธ์
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              สร้าง แก้ไข และลบข่าวสารประชาสัมพันธ์ที่แสดงผลในแต่ละหน้าเว็บหลัก
            </p>
          </div>
          <Link
            href="/admin/news/new"
            className="inline-flex items-center gap-1 px-5 py-3 rounded-full bg-tcc-blue hover:bg-tcc-blue-light text-white dark:bg-tcc-gold dark:hover:bg-tcc-gold-light dark:text-tcc-blue-dark font-heading font-bold text-xs shadow-md transition-all duration-300 transform hover:-translate-y-0.5 self-start sm:self-auto cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>เพิ่มข่าวสารใหม่</span>
          </Link>
        </div>

        {/* News Table */}
        <div className="bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200/50 dark:border-zinc-800 rounded-2xl overflow-hidden">
          {newsList.length === 0 ? (
            <div className="text-center py-20 text-zinc-500">
              ไม่มีข่าวสารประชาสัมพันธ์ในคลัง โปรดสร้างข้อมูลข่าวชิ้นแรก!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-zinc-800/40 text-xs font-heading font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider border-b border-zinc-200/50 dark:border-zinc-800">
                    <th className="py-4 px-6">หัวข้อข่าวสาร</th>
                    <th className="py-4 px-6 w-36">หมวดหมู่</th>
                    <th className="py-4 px-6 w-44">วันที่ลงประกาศ</th>
                    <th className="py-4 px-6 w-44 text-right">ดำเนินการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-800 text-sm">
                  {newsList.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/20 transition-colors"
                    >
                      <td className="py-4 px-6 font-medium text-zinc-900 dark:text-zinc-150 max-w-xs md:max-w-md truncate">
                        {item.title}
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold bg-tcc-blue/5 text-tcc-blue dark:bg-tcc-gold/10 dark:text-tcc-gold-light border border-tcc-blue/10 dark:border-tcc-gold/10">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-zinc-500 text-xs font-medium">
                        {new Date(item.created_at).toLocaleString("th-TH", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="py-4 px-6 text-right space-x-2.5 whitespace-nowrap">
                        <Link
                          href={`/admin/news/${item.id}`}
                          className="text-xs font-heading font-bold text-tcc-blue dark:text-tcc-gold hover:underline cursor-pointer"
                        >
                          แก้ไข
                        </Link>
                        <button
                          onClick={() => handleDelete(item.id)}
                          disabled={actionLoading === item.id}
                          className="text-xs font-heading font-bold text-rose-500 hover:underline cursor-pointer disabled:opacity-50"
                        >
                          {actionLoading === item.id ? "กำลังลบ..." : "ลบออก"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
