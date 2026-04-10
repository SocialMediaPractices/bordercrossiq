"use client";

import { useState } from "react";

export default function Header() {
  const [lang, setLang] = useState<"EN" | "ES">("EN");

  return (
    <header className="bg-[#1a1a2e] text-white px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#00bcd4] rounded-full flex items-center justify-center font-bold text-lg">
          C
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">CruzAI</h1>
          <p className="text-[#00bcd4] text-sm">Smart Border Crossing Times</p>
        </div>
      </div>
      <button
        onClick={() => setLang(lang === "EN" ? "ES" : "EN")}
        className="flex items-center gap-2 bg-[#2a2a4e] rounded-full px-3 py-1.5 text-sm hover:bg-[#3a3a5e] transition-colors"
      >
        <span className="text-lg">{lang === "ES" ? "🇲🇽" : "🇺🇸"}</span>
        <span>{lang}</span>
      </button>
    </header>
  );
}
