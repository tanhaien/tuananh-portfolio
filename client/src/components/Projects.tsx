import { motion } from "framer-motion";
import { Link } from "wouter";
import { projectsData } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="relative inline-block">
            Featured Projects
            <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl border border-slate-200/80 shadow-md overflow-hidden hover:shadow-xl transition-shadow group flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="aspect-[16/9] w-full relative overflow-hidden bg-[#0B1120] border-b border-slate-200 flex items-center justify-center">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : (
                  <div className="flex items-center justify-center text-4xl text-[#38BDF8]/50">
                    <i className={`fas ${project.icon}`}></i>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#007ACC] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-gray-500 mt-1">
                      {project.organization} · {project.year}
                    </p>
                  </div>
                  {project.partnerLogo && (
                    <img
                      src={project.partnerLogo}
                      alt="Partner emblem"
                      className="w-9 h-9 rounded-lg object-contain shrink-0"
                    />
                  )}
                </div>

                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {project.partnerDescription && (
                  <div className="mb-4 bg-slate-50 border border-slate-200/70 p-3 rounded-lg text-xs text-gray-700 leading-relaxed">
                    <p className="italic">{project.partnerDescription}</p>
                    <div className="flex flex-wrap gap-3 mt-2 not-italic">
                      {project.articleUrl && (
                        <Link
                          href={project.articleUrl}
                          className="text-[#007ACC] font-semibold hover:underline inline-flex items-center"
                        >
                          <i className="fas fa-newspaper mr-1.5"></i>
                          Read Tech Note
                        </Link>
                      )}
                      {project.partnerUrl && (
                        <a
                          href={project.partnerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#007ACC] font-medium hover:underline inline-flex items-center"
                        >
                          <i className="fas fa-external-link-alt mr-1.5"></i>
                          {project.partnerLinkLabel ?? "View Details"}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
