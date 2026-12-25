import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, Terminal } from "lucide-react";
import { blogPosts, blogUiCopy } from "@/lib/blogData";
import { useBlogLang } from "@/hooks/use-blog-lang";
import BlogLangSwitch from "@/components/BlogLangSwitch";

export default function BlogIndex() {
  const { lang, setLang } = useBlogLang();
  const ui = blogUiCopy[lang];

  useEffect(() => {
    document.title =
      lang === "vi"
        ? "Tech Blog — Phạm Tuấn Anh | AI Infrastructure & Edge AI"
        : "Tech Blog — Pham Tuan Anh | AI Infrastructure & Edge AI";
    window.scrollTo(0, 0);
  }, [lang]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#007ACC] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {ui.portfolioLink}
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Terminal className="w-4 h-4 text-[#007ACC]" />
            <span>{ui.headerBrand}</span>
          </div>

          <div className="flex items-center gap-3">
            <BlogLangSwitch lang={lang} onChange={setLang} />
            <a
              href="https://github.com/tanhaien/ai-infra-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#007ACC] hover:underline"
            >
              {ui.githubLab}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#007ACC]/10 text-[#007ACC] text-xs font-semibold uppercase tracking-wide mb-4">
            {ui.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            {ui.indexTitle}
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
            {ui.indexSubtitle}
          </p>
        </motion.div>

        <div className="space-y-8">
          {blogPosts.map((post, index) => {
            const content = post.locales[lang];
            return (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <Link href={`/blog/${post.slug}`} className="block group">
                  <div className="bg-[#0b1020] p-4 md:p-6 border-b border-slate-200 overflow-hidden">
                    <img
                      src={post.coverImage}
                      alt={content.title}
                      className="w-full h-auto rounded-lg transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </div>
                </Link>

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {content.readTime}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-sky-50 text-[#007ACC] font-semibold">
                      EN / VI
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-[#007ACC] hover:text-[#007ACC] transition-colors mb-3">
                      {content.title}
                    </h2>
                  </Link>

                  <p className="text-slate-600 leading-relaxed mb-5">
                    {content.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {content.keyMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg bg-slate-50 border border-slate-200 p-3"
                      >
                        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                          {metric.label}
                        </p>
                        <p className="text-base md:text-lg font-bold text-[#007ACC] mt-0.5">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 bg-[#007ACC] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0063a6] transition-colors"
                    >
                      {ui.readFullPost}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={post.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#007ACC] transition-colors"
                    >
                      {ui.viewLabRepo}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
