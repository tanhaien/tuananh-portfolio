import { Globe } from "lucide-react";
import type { BlogLang } from "@/hooks/use-blog-lang";

interface BlogLangSwitchProps {
  lang: BlogLang;
  onChange: (lang: BlogLang) => void;
}

export default function BlogLangSwitch({ lang, onChange }: BlogLangSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Blog language switcher"
      className="inline-flex items-center rounded-full bg-slate-100 p-0.5 border border-slate-200 text-xs font-semibold"
    >
      <span className="pl-2 pr-1 text-slate-500 hidden sm:inline-flex items-center">
        <Globe className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={lang === "en"}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === "en"
            ? "bg-[#007ACC] text-white shadow-sm"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("vi")}
        aria-pressed={lang === "vi"}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === "vi"
            ? "bg-[#007ACC] text-white shadow-sm"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        VI
      </button>
    </div>
  );
}
