import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { blogPosts, blogUiCopy } from "@/lib/blogData";
import { useBlogLang } from "@/hooks/use-blog-lang";
import BlogLangSwitch from "@/components/BlogLangSwitch";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const { lang, setLang } = useBlogLang();
  const ui = blogUiCopy[lang];
  const post = blogPosts.find((p) => p.slug === params.slug);
  const content = post ? post.locales[lang] : null;

  useEffect(() => {
    document.title = content
      ? `${content.title} | Pham Tuan Anh`
      : `${ui.notFoundTitle} | Pham Tuan Anh`;
  }, [content, ui.notFoundTitle]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params.slug]);

  if (!post || !content) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <div className="mb-6">
          <BlogLangSwitch lang={lang} onChange={setLang} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">{ui.notFoundTitle}</h1>
        <p className="text-slate-600 mb-6">{ui.notFoundBody}</p>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 bg-[#007ACC] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0063a6]"
        >
          <ArrowLeft className="w-4 h-4" />
          {ui.backToBlog}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#007ACC] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {ui.allPosts}
          </Link>

          <Link
            href="/"
            className="hidden sm:inline-block text-sm font-semibold text-slate-800 hover:text-[#007ACC] transition-colors"
          >
            Pham Tuan Anh
          </Link>

          <div className="flex items-center gap-3">
            <BlogLangSwitch lang={lang} onChange={setLang} />
            <a
              href={post.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#007ACC] hover:underline"
            >
              {ui.sourceRepo}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <article className="flex-grow container mx-auto px-4 py-10 md:py-16 max-w-4xl">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-10"
        >
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {content.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-4">
            {content.title}
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-6">
            {content.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium bg-white border border-slate-200 text-slate-700 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {content.keyMetrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm"
              >
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  {metric.label}
                </p>
                <p className="text-xl font-bold text-[#007ACC] mt-1">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-snug">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="space-y-12">
          {content.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm"
            >
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
                {section.heading}
              </h2>

              <div className="space-y-4">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.callout && (
                <div className="mt-6 rounded-xl bg-sky-50 border-l-4 border-[#007ACC] p-4 flex gap-3">
                  <Lightbulb className="w-5 h-5 text-[#007ACC] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-1">
                      {section.callout.title}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {section.callout.body}
                    </p>
                  </div>
                </div>
              )}

              {section.diagram && (
                <figure className="mt-6">
                  <div className="rounded-xl bg-[#0b1020] p-2 md:p-4 border border-slate-200 overflow-hidden">
                    <img
                      src={section.diagram.src}
                      alt={section.diagram.alt}
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                  <figcaption className="text-xs text-slate-500 text-center mt-2.5">
                    {section.diagram.caption}
                  </figcaption>
                </figure>
              )}

              {section.code && (
                <div className="mt-6 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300 font-mono">
                    <span>{section.code.label}</span>
                    <span className="uppercase text-sky-400">
                      {section.code.language}
                    </span>
                  </div>
                  <pre className="p-4 overflow-x-auto text-xs md:text-sm text-slate-100 leading-relaxed font-mono">
                    <code>{section.code.code}</code>
                  </pre>
                </div>
              )}

              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} className="px-4 py-3 whitespace-nowrap">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? "font-medium text-slate-900 whitespace-nowrap"
                                  : cIdx === 1
                                    ? "font-mono text-xs md:text-sm text-[#007ACC] font-semibold"
                                    : "text-slate-600"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.postmortems && (
                <div className="mt-6 space-y-5">
                  {section.postmortems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
                    >
                      <div className="flex items-start gap-2.5 mb-3">
                        <AlertTriangle className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                        <h3 className="text-base font-bold text-slate-900">
                          <span className="font-mono text-xs text-amber-700 bg-amber-100 px-2 py-0.5 rounded mr-2">
                            {item.id}
                          </span>
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-700 mb-2">
                        <strong className="text-slate-900">{ui.symptomLabel}</strong>{" "}
                        {item.symptom}
                      </p>
                      <pre className="bg-slate-900 text-slate-100 text-xs font-mono p-3 rounded-lg overflow-x-auto mb-3">
                        <code>{item.diagnostic}</code>
                      </pre>
                      <p className="text-sm text-slate-700 mb-2">
                        <strong className="text-slate-900">{ui.rootCauseLabel}</strong>{" "}
                        {item.rootCause}
                      </p>
                      <p className="text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-3 flex items-start gap-2">
                        <Wrench className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>{ui.fixLabel}</strong> {item.fix}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {section.bullets && (
                <ul className="mt-5 space-y-2.5 list-disc pl-5 text-slate-700">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold mb-1">{ui.ctaTitle}</h3>
            <p className="text-sm text-slate-300">{ui.ctaBody}</p>
          </div>
          <a
            href={post.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#007ACC] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#008be6] transition-colors whitespace-nowrap"
          >
            {ui.ctaButton}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </article>
    </div>
  );
}
