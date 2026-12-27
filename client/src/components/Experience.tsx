import { motion } from "framer-motion";
import { experienceData } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-[#E5E5E5]/10">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="relative inline-block">
            Work Experience
            <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
          </span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#007ACC]/20 transform md:translate-x-px"></div>

          {/* Experience Items */}
          {experienceData.map((experience, index) => {
            const card = (
              <div className="w-full md:max-w-md bg-white p-6 rounded-xl border border-slate-100 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl border border-slate-200/80 bg-slate-50 p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                    {experience.logoUrl ? (
                      <img
                        src={experience.logoUrl}
                        alt={`${experience.company} logo`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <i className="fas fa-building text-[#007ACC] text-lg"></i>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-[#007ACC] leading-snug">
                      {experience.company}
                    </h3>
                    <p className="text-sm text-gray-500">{experience.period}</p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-slate-800 mb-3">
                  {experience.title}
                </p>

                {experience.description && (
                  <p className="text-sm text-gray-700 mb-3 italic bg-slate-50 border-l-2 border-[#007ACC]/40 px-3 py-2 rounded-r">
                    {experience.description}
                  </p>
                )}

                <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1.5 leading-relaxed">
                  {experience.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>

                {experience.websiteUrl && (
                  <div className="mt-3 pt-2.5 border-t border-gray-100">
                    <a
                      href={experience.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#007ACC] hover:underline inline-flex items-center"
                    >
                      <i className="fas fa-external-link-alt mr-1.5"></i>
                      Visit organization
                    </a>
                  </div>
                )}
              </div>
            );

            return (
              <motion.div
                key={index}
                className="relative mb-10 pl-6 md:pl-0"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true, margin: "-80px" }}
              >
                <div className="flex flex-col md:flex-row items-center">
                  {index % 2 === 0 ? (
                    <>
                      <div className="flex w-full md:w-1/2 md:justify-end mb-4 md:mb-0 md:pr-8">
                        {card}
                      </div>
                      <div className="hidden md:flex md:w-1/2 justify-start md:pl-8" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block md:w-1/2" />
                      <div className="flex w-full md:w-1/2 justify-start md:pl-8">
                        {card}
                      </div>
                    </>
                  )}
                  <div className="absolute left-0 md:left-1/2 top-6 md:top-1/2 w-8 h-8 bg-[#007ACC] rounded-full border-4 border-white transform -translate-x-1/2 md:-translate-y-1/2 flex items-center justify-center shadow-sm">
                    <i className="fas fa-briefcase text-white text-xs"></i>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
