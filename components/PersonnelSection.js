"use client";

import { useState } from "react";

export default function PersonnelSection() {
  const [activeDept, setActiveDept] = useState("all");

  const staff = [
    {
      name: "ดร.สมชาย นพคุณ",
      role: "ผู้อำนวยการวิทยาลัยพณิชยการธนบุรี",
      department: "exec",
      deptLabel: "ฝ่ายบริหาร",
      contact: "somchay.n@tcc.ac.th",
      avatarGradient: "from-blue-600 to-indigo-700",
      avatarText: "ผู้อำนวยการ",
    },
    {
      name: "นางนภา รักสงบ",
      role: "รองผู้อำนวยการฝ่ายวิชาการ",
      department: "exec",
      deptLabel: "ฝ่ายบริหาร",
      contact: "napa.r@tcc.ac.th",
      avatarGradient: "from-indigo-500 to-purple-600",
      avatarText: "รองวิชาการ",
    },
    {
      name: "นายวิศรุต เกียรติทวี",
      role: "หัวหน้าแผนกวิชาเทคโนโลยีสารสนเทศ",
      department: "it",
      deptLabel: "แผนกไอที",
      contact: "wisarut.k@tcc.ac.th",
      avatarGradient: "from-teal-500 to-emerald-600",
      avatarText: "IT",
    },
    {
      name: "นางสาวศิริพร บุญช่วย",
      role: "หัวหน้าแผนกวิชาการบัญชี",
      department: "acc",
      deptLabel: "แผนกบัญชี",
      contact: "siriporn.b@tcc.ac.th",
      avatarGradient: "from-blue-400 to-cyan-500",
      avatarText: "ACC",
    },
    {
      name: "นายกิตติศักดิ์ เจริญดี",
      role: "หัวหน้าแผนกวิชาการตลาด",
      department: "mkt",
      deptLabel: "แผนกการตลาด",
      contact: "kittisak.c@tcc.ac.th",
      avatarGradient: "from-amber-500 to-orange-600",
      avatarText: "MKT",
    },
  ];

  const filteredStaff = activeDept === "all" ? staff : staff.filter(person => person.department === activeDept);

  return (
    <section id="personnel" className="py-16 bg-slate-50 dark:bg-zinc-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white">
              บุคลากรและคณาจารย์
            </h2>
            <p className="font-sans text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
              ทำเนียบคณะผู้บริหารวิทยาลัยพณิชยการธนบุรีและหัวหน้าแผนกวิชาการศึกษาต่างๆ
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", name: "ทั้งหมด" },
              { id: "exec", name: "ฝ่ายบริหาร" },
              { id: "acc", name: "แผนกบัญชี" },
              { id: "mkt", name: "แผนกการตลาด" },
              { id: "it", name: "แผนกไอที" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveDept(tab.id)}
                className={`px-4 py-2 rounded-full font-heading font-medium text-xs sm:text-sm transition-all duration-300 ${
                  activeDept === tab.id
                    ? "bg-tcc-blue text-white dark:bg-tcc-gold dark:text-tcc-blue-dark shadow-sm"
                    : "text-zinc-500 hover:bg-zinc-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStaff.map((person, idx) => (
            <div
              key={idx}
              className="flex items-center gap-5 p-6 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/50 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full shrink-0 bg-gradient-to-br ${person.avatarGradient} text-white flex flex-col items-center justify-center font-heading font-bold text-center text-xs shadow-md p-2 relative overflow-hidden`}
              >
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10" />
                <span className="relative z-10 leading-snug">{person.avatarText}</span>
              </div>
              <div className="space-y-1.5 min-w-0">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold bg-tcc-blue/5 text-tcc-blue dark:bg-tcc-gold/10 dark:text-tcc-gold-light border border-tcc-blue/10 dark:border-tcc-gold/10">
                  {person.deptLabel}
                </span>
                <h3 className="font-heading font-bold text-base sm:text-lg text-zinc-950 dark:text-white line-clamp-1 group-hover:text-tcc-blue dark:group-hover:text-tcc-gold transition-colors">
                  {person.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-tight">
                  {person.role}
                </p>
                <a
                  href={`mailto:${person.contact}`}
                  className="font-display text-xs text-tcc-blue/70 dark:text-tcc-gold/80 hover:underline block truncate"
                >
                  {person.contact}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
