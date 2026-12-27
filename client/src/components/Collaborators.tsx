import { motion } from "framer-motion";
import { collaboratorsData } from "@/lib/data";

export default function Collaborators() {
  return (
    <section id="collaborators" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="relative inline-block">
              Collaborators
              <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Engineers and collaborators I have worked with on Edge AI, multimodal systems, and computer vision projects.
          </p>
        </motion.div>

        <div
          className={`grid gap-8 ${
            collaboratorsData.length === 1
              ? "grid-cols-1 max-w-2xl mx-auto"
              : collaboratorsData.length === 2
                ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {collaboratorsData.map((collaborator, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-xl border border-slate-200/80 shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-[#007ACC]/10 rounded-full flex items-center justify-center text-[#007ACC] mr-4 overflow-hidden shrink-0">
                    {collaborator.imageUrl ? (
                      <img
                        src={collaborator.imageUrl}
                        alt={collaborator.name}
                        className="w-full h-full object-cover rounded-full border-2 border-[#007ACC]/20"
                      />
                    ) : (
                      <i className="fas fa-user-tie text-2xl"></i>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#007ACC]">
                      {collaborator.name}
                    </h3>
                    <p className="text-sm text-gray-600">{collaborator.title}</p>
                  </div>
                </div>

                <div className="mb-4 flex-grow">
                  <p className="text-sm font-medium mb-2 text-gray-700 flex items-center">
                    <i className="fas fa-microchip text-[#007ACC] mr-2"></i>
                    {collaborator.organization}
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {collaborator.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {collaborator.linkedin && (
                    <a
                      href={collaborator.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-700 hover:text-[#007ACC] font-medium"
                    >
                      <i className="fab fa-linkedin mr-1.5 text-[#007ACC]"></i>
                      LinkedIn
                    </a>
                  )}

                  {collaborator.github && (
                    <a
                      href={collaborator.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-700 hover:text-[#007ACC] font-medium"
                    >
                      <i className="fab fa-github mr-1.5 text-[#007ACC]"></i>
                      GitHub
                    </a>
                  )}

                  {collaborator.website && (
                    <a
                      href={collaborator.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-700 hover:text-[#007ACC] font-medium"
                    >
                      <i className="fas fa-globe mr-1.5 text-[#007ACC]"></i>
                      Portfolio
                    </a>
                  )}

                  {collaborator.googleScholar && (
                    <a
                      href={collaborator.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-700 hover:text-[#007ACC] font-medium"
                    >
                      <i className="fas fa-graduation-cap mr-1.5 text-[#007ACC]"></i>
                      Google Scholar
                    </a>
                  )}

                  {collaborator.collaborationLabel && (
                    <span className="inline-flex items-center text-xs font-medium bg-sky-50 text-[#007ACC] px-2.5 py-1 rounded-full">
                      <i className="fas fa-code-branch mr-1.5"></i>
                      {collaborator.collaborationLabel}
                    </span>
                  )}

                  {collaborator.publications ? (
                    <span className="inline-flex items-center text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                      <i className="fas fa-book mr-1.5 text-[#007ACC]"></i>
                      {collaborator.publications} joint publications
                    </span>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
