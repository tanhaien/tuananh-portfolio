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
            Publications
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
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-[#007ACC]">Journal Articles & Conference Papers</h3>
            <ul className="space-y-4">
              {publicationsData.map((publication, index) => (
                <motion.li 
                  key={index}
                  className="border-l-4 border-[#007ACC]/70 pl-4 py-1"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-gray-800 font-medium">{publication.title}</p>
                  <p className="text-sm text-gray-600">{publication.journal}, {publication.year}</p>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#007ACC]">Awards & Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {awardsData.map((award, index) => (
                <motion.div 
                  key={index}
                  className="bg-[#E5E5E5]/20 p-4 rounded-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <p className="text-gray-800 font-medium">{award.title}</p>
                  <p className="text-sm text-gray-600">{award.details}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
