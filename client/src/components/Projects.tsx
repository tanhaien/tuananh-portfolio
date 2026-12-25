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
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {project.imageUrl ? (
                <div className="h-48 relative overflow-hidden bg-white flex items-center justify-center">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="h-48 bg-[#E5E5E5]/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-4xl text-[#007ACC]/30 group-hover:scale-110 transition-transform">
                    <i className={`fas ${project.icon}`}></i>
                  </div>
                </div>
              )}

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold group-hover:text-[#007ACC] transition-colors">{project.title}</h3>
                    <p className="text-sm text-gray-600">{project.organization}, {project.year}</p>
                  </div>
                  {project.partnerLogo && (
                    <img 
                      src={project.partnerLogo} 
                      alt="Partner logo" 
                      className="w-10 h-10 object-contain"
                    />
                  )}
                </div>

                <p className="text-sm text-gray-700 mb-3">
                  {project.description}
                </p>

                {project.partnerDescription && (
                  <div className="mb-3 bg-[#E5E5E5]/30 p-2 rounded text-xs text-gray-700 italic">
                    <p>{project.partnerDescription}</p>
                    <div className="flex flex-wrap gap-3 mt-1.5 not-italic">
                      {"articleUrl" in project && project.articleUrl && (
                        <Link
                          href={project.articleUrl}
                          className="text-[#007ACC] font-medium hover:underline inline-flex items-center"
                        >
                          <i className="fas fa-newspaper mr-1"></i>
                          Read Tech Note
                        </Link>
                      )}
                      {project.partnerUrl && (
                        <a 
                          href={project.partnerUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[#007ACC] hover:underline inline-flex items-center"
                        >
                          <i className="fas fa-external-link-alt mr-1"></i>
                          View Details
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs bg-[#E5E5E5]/40 px-2 py-1 rounded-full">{tech}</span>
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