import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen pt-24 bg-gradient-to-b from-[#E5E5E5]/20 to-white">
      <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
        <motion.div 
          className="md:w-1/2 mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="block">AI Engineer</span>
            <span className="block mt-2 text-[#007ACC]">& IoT Researcher</span>
          </h1>
          <p className="text-xl mb-6 text-gray-600 leading-relaxed">
            Developing cutting-edge solutions at the intersection of AI and IoT with 3+ years of experience in Computer Vision, Large Language Models, and Agentic AI.
          </p>
          <div className="flex space-x-4">
            <a 
              href="#contact" 
              className="bg-[#007ACC] text-white px-6 py-3 rounded-md font-medium hover:bg-[#007ACC]/90 transition-colors"
            >
              Get in Touch
            </a>
            <a 
              href="#experience" 
              className="border border-[#007ACC] text-[#007ACC] px-6 py-3 rounded-md font-medium hover:bg-[#007ACC]/10 transition-colors"
            >
              View Experience
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute -inset-0.5 bg-[#007ACC]/20 rounded-full blur-md"></div>
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-lg relative bg-[#E5E5E5]/30 flex items-center justify-center">
              <span className="text-6xl text-[#007ACC]/40 font-bold">TA</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
