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
            Kinh Nghiệm Làm Việc
            <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
          </span>
        </motion.h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#007ACC]/20 transform md:translate-x-px"></div>
          
          {/* Experience Items */}
          {experienceData.map((experience, index) => (
            <motion.div 
              key={index}
              className="relative mb-12"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex flex-col md:flex-row items-center">
                {index % 2 === 0 ? (
                  <>
                    <div className="flex md:w-1/2 md:justify-end mb-6 md:mb-0 md:pr-8">
                      <div className="w-full md:max-w-md bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center mb-4">
                          {experience.logoUrl && (
                            <img 
                              src={experience.logoUrl} 
                              alt={`${experience.company} logo`} 
                              className="w-12 h-12 mr-3 object-contain"
                            />
                          )}
                          <div>
                            <h3 className="text-xl font-bold text-[#007ACC]">{experience.company}</h3>
                            <p className="text-gray-600">{experience.period}</p>
                          </div>
                        </div>
                        
                        <p className="text-sm font-semibold mb-3">{experience.title}</p>
                        
                        {experience.description && (
                          <p className="text-sm text-gray-700 mb-3 italic bg-[#E5E5E5]/30 p-2 rounded">
                            {experience.description}
                          </p>
                        )}
                        
                        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                          {experience.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                        
                        {experience.websiteUrl && (
                          <div className="mt-3 pt-2 border-t border-gray-100">
                            <a 
                              href={experience.websiteUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-xs text-[#007ACC] hover:underline flex items-center"
                            >
                              <i className="fas fa-external-link-alt mr-1"></i>
                              Tìm hiểu thêm về tổ chức
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex md:w-1/2 justify-start md:pl-8">
                      <div className="absolute left-0 md:left-1/2 w-8 h-8 bg-[#007ACC] rounded-full border-4 border-white transform -translate-x-1/2 flex items-center justify-center">
                        <i className="fas fa-briefcase text-white text-xs"></i>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:w-1/2 mb-6 md:mb-0 order-2 md:order-1"></div>
                    <div className="flex md:w-1/2 justify-start md:pl-8 order-1 md:order-2">
                      <div className="w-full md:max-w-md bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center mb-4">
                          {experience.logoUrl && (
                            <img 
                              src={experience.logoUrl} 
                              alt={`${experience.company} logo`} 
                              className="w-12 h-12 mr-3 object-contain"
                            />
                          )}
                          <div>
                            <h3 className="text-xl font-bold text-[#007ACC]">{experience.company}</h3>
                            <p className="text-gray-600">{experience.period}</p>
                          </div>
                        </div>
                        
                        <p className="text-sm font-semibold mb-3">{experience.title}</p>
                        
                        {experience.description && (
                          <p className="text-sm text-gray-700 mb-3 italic bg-[#E5E5E5]/30 p-2 rounded">
                            {experience.description}
                          </p>
                        )}
                        
                        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                          {experience.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                        
                        {experience.websiteUrl && (
                          <div className="mt-3 pt-2 border-t border-gray-100">
                            <a 
                              href={experience.websiteUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-xs text-[#007ACC] hover:underline flex items-center"
                            >
                              <i className="fas fa-external-link-alt mr-1"></i>
                              Tìm hiểu thêm về tổ chức
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-8 h-8 bg-[#007ACC] rounded-full border-4 border-white transform -translate-x-1/2 flex items-center justify-center">
                      <i className="fas fa-briefcase text-white text-xs"></i>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
