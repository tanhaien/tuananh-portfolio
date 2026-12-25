import { motion } from "framer-motion";
import { publicationsData, awardsData } from "@/lib/data";

export default function Publications() {
  return (
    <section id="publications" className="py-16 md:py-24 bg-[#E5E5E5]/10">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="relative inline-block">
            Publications &amp; Recognition
            <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
          </span>
        </motion.h2>
        
        <motion.div 
          className="bg-white rounded-lg shadow-md p-6 md:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <h3 className="text-xl font-semibold text-[#007ACC]">Selected Publications</h3>
              <div className="flex-grow border-t border-gray-200 ml-4"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {publicationsData.map((publication, index) => (
                <motion.div 
                  key={index}
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {publication.imageUrl && (
                    <div className="w-24 h-24 flex-shrink-0">
                      <img 
                        src={publication.imageUrl} 
                        alt="Publication" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  
                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-gray-800 font-medium">{publication.title}</h4>
                      {publication.journalLogo && (
                        <img 
                          src={publication.journalLogo} 
                          alt="Journal logo" 
                          className="w-8 h-8 object-contain ml-2"
                        />
                      )}
                    </div>
                    
                    <div className="flex items-center mb-2">
                      <span className="text-sm text-gray-600 mr-2">{publication.journal}, {publication.year}</span>
                      {publication.doi && (
                        <span className="text-xs text-[#007ACC] bg-[#E5E5E5]/40 px-2 py-1 rounded-full">
                          DOI: {publication.doi}
                        </span>
                      )}
                    </div>
                    
                    {publication.abstract && (
                      <div className="bg-[#E5E5E5]/20 p-2 rounded mb-2">
                        <p className="text-xs text-gray-700 italic">
                          {publication.abstract}
                        </p>
                      </div>
                    )}
                    
                    {publication.url && (
                      <a 
                        href={publication.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-[#007ACC] hover:underline inline-flex items-center"
                      >
                        <i className="fas fa-external-link-alt mr-1"></i>
                        View Paper
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <div className="flex items-center mb-6">
              <h3 className="text-xl font-semibold text-[#007ACC]">Honors, Media &amp; Certifications</h3>
              <div className="flex-grow border-t border-gray-200 ml-4"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {awardsData.map((award, index) => (
                <motion.div 
                  key={index}
                  className="bg-white border border-[#E5E5E5] p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start">
                    {award.logoUrl && (
                      <img 
                        src={award.logoUrl} 
                        alt="Organization logo" 
                        className="w-10 h-10 object-contain mr-3"
                      />
                    )}
                    <div>
                      <h4 className="text-gray-800 font-medium">{award.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{award.details}</p>
                      
                      {award.description && (
                        <p className="text-xs text-gray-700 italic mb-2">
                          {award.description}
                        </p>
                      )}
                      
                      {award.issuerUrl && (
                        <a 
                          href={award.issuerUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-[#007ACC] hover:underline inline-flex items-center"
                        >
                          <i className="fas fa-external-link-alt mr-1"></i>
                          {"linkLabel" in award && award.linkLabel ? award.linkLabel : "View Reference"}
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
