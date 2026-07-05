"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    async function checkUser() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push("/admin");
      }
    }
    checkUser();
  }, [router]);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (isSignUp) {
        // Sign Up Flow
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        setSuccessMsg("สมัครสมาชิกสำเร็จ! โปรดตรวจสอบอีเมลของคุณเพื่อยืนยัน (หากเปิดใช้งานยืนยันอีเมล) หรือสามารถลองล็อกอินได้ทันที");
        setIsSignUp(false);
      } else {
        // Sign In Flow
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push("/admin");
      }
    } catch (err) {
      setErrorMsg(err.message || "เกิดข้อผิดพลาดในการตรวจสอบสิทธิ์");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-zinc-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-tcc-blue dark:bg-tcc-gold text-white dark:text-tcc-blue-dark flex items-center justify-center font-heading font-extrabold text-xl shadow-md">
            TCC
          </div>
        </Link>
        <h2 className="text-center font-heading font-bold text-2xl sm:text-3xl text-zinc-900 dark:text-white">
          {isSignUp ? "ลงทะเบียนแอดมินใหม่" : "ระบบผู้ดูแลระบบ (Admin)"}
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
          วิทยาลัยพณิชยการธนบุรี
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-zinc-900 py-8 px-4 shadow-md sm:rounded-3xl sm:px-10 border border-zinc-200/50 dark:border-zinc-800">
          <form className="space-y-6" onSubmit={handleAuth}>
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-800 dark:text-rose-400 border border-rose-200 dark:border-rose-800 text-xs font-sans">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-sans">
                {successMsg}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                อีเมลผู้ใช้งาน (Email)
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                placeholder="admin@tcc.ac.th"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-heading font-semibold text-xs text-zinc-500 dark:text-zinc-400">
                รหัสผ่าน (Password)
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-850 text-sm focus:outline-none focus:ring-2 focus:ring-tcc-blue dark:focus:ring-tcc-gold transition-shadow"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-tcc-blue hover:bg-tcc-blue-light text-white dark:bg-tcc-gold dark:hover:bg-tcc-gold-light dark:text-tcc-blue-dark font-heading font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white dark:text-tcc-blue-dark" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <span>{isSignUp ? "สร้างบัญชีแอดมิน" : "เข้าสู่ระบบหลังบ้าน"}</span>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-xs font-sans text-zinc-500 dark:text-zinc-400">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="hover:underline text-tcc-blue dark:text-tcc-gold font-semibold"
            >
              {isSignUp ? "มีบัญชีอยู่แล้ว? เข้าสู่ระบบ" : "สมัครบัญชีแอดมินใหม่สำหรับทดสอบ"}
            </button>
            <Link href="/" className="hover:underline">
              กลับสู่หน้าเว็บหลัก
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
