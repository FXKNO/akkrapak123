"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function EditNewsPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("ประชาสัมพันธ์");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function checkAuthAndFetchNews() {
      try {
        const { data: { session: activeSession } } = await supabase.auth.getSession();
        if (!activeSession) {
          router.push("/admin/login");
          return;
        }
        setSession(activeSession);

        if (id) {
          const { data, error } = await supabase
            .from("news")
            .select("*")
            .eq("id", id)
            .single();

          if (error) throw error;
          if (data) {
            setTitle(data.title);
            setCategory(data.category);
            setContent(data.content);
            setImageUrl(data.image_url || "");
            setFileUrl(data.file_url || "");
          }
        }
      } catch (err) {
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลข่าวสาร: " + err.message);
        router.push("/admin");
      } finally {
        setLoading(false);
      }
    }
    checkAuthAndFetchNews();
  }, [id, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content || !category) {
      alert("กรุณากรอกหัวข้อ หมวดหมู่ และเนื้อหาข่าวสาร");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("news")
        .update({
          title,
          category,
          content,
          image_url: imageUrl || null,
          file_url: fileUrl || null,
        })
        .eq("id", id);

      if (error) throw error;
      router.push("/admin");
    } catch (err) {
      alert("เกิดข้อผิดพลาดในการอัปเดตข้อมูลข่าวสาร: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="animate-pulse font-sans text-sm text-zinc-500">
          กำลังโหลดข้อมูลและตรวจสอบสิทธิ์...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950/20 font-sans">
      <nav className="bg-tcc-blue dark:bg-zinc-900 text-white py-4 shadow-md px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/admin" className="font-heading font-bold text-lg">
            TCC Control Panel
          </Link>
          <Link
            href="/admin"
            className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-heading font-bold text-xs transition-colors cursor-pointer"
          >
            ย้อนกลับ
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-10 px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-2xl text-zinc-900 dark:text-white">
            แก้ไขข่าวสารประชาสัมพันธ์
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            แก้ไขข้อมูลในแต่ละฟิลด์แล้วกดบันทึกข้อมูลเพื่ออัปเดตลงบน Supabase
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200/50 dark:border-zinc-800 rounded-2xl space-y-6">
          <div className="space-y-1.5">
            <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
              หัวข้อข่าวสาร *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
              placeholder="หัวข้อข่าวสาร..."
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
              หมวดหมู่ข่าวสาร *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
            >
              <option value="ประชาสัมพันธ์">งานประชาสัมพันธ์</option>
              <option value="กิจกรรม">ข่าวกิจกรรม</option>
              <option value="จัดซื้อจัดจ้าง">ข่าวจัดซื้อจัดจ้าง</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
              เนื้อหาข่าวสาร (Content) *
            </label>
            <textarea
              required
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow resize-none"
              placeholder="กรอกเนื้อหารายละเอียดข่าวสาร..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                ลิงก์รูปภาพประกอบ (Image URL)
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                ลิงก์ไฟล์เอกสารแนบ PDF (File URL)
              </label>
              <input
                type="text"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                placeholder="https://example.com/document.pdf"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-zinc-100 dark:border-zinc-800">
            <Link
              href="/admin"
              className="px-6 py-2.5 rounded-full bg-zinc-200 hover:bg-zinc-300 text-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-750 dark:text-zinc-200 font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              ยกเลิก
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-full bg-tcc-blue hover:bg-tcc-blue-light text-white dark:bg-tcc-gold dark:hover:bg-tcc-gold-light dark:text-tcc-blue-dark font-heading font-bold text-xs shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>กำลังอัปเดต...</span>
                </>
              ) : (
                <span>อัปเดตข้อมูล</span>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
