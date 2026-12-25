import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Footer() {
  // Social media links
  const socialLinks = [
    { icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/tuan-anh-pham-852bb529b/", label: "LinkedIn" },
    { icon: "fab fa-github", url: "https://github.com/tanhaien", label: "GitHub" },
    { icon: "fas fa-graduation-cap", url: "https://scholar.google.com/citations?user=lc6mGQkAAAAJ&hl=en", label: "Google Scholar" },
    { icon: "fas fa-envelope", url: "mailto:tuananh.ai.en@gmail.com", label: "Email" }
  ];
  
  return (
    <footer className="bg-gradient-to-r from-[#1e293b] to-[#2D2D2D] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#2D2D2D] text-sm font-bold shadow-glow">
                  TA
                </div>
                <div>
                  <p className="font-medium text-lg">Phạm Tuấn Anh</p>
                  <p className="text-sm text-gray-300">AI Engineer & IoT Researcher</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Developing cutting-edge solutions at the intersection of AI and IoT, specializing in Computer Vision and Edge AI optimization.
              </p>
            </motion.div>
          </div>
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <i className="fas fa-link mr-2 text-[#007ACC]"></i> 
                Quick Links
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <a href="#home" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Home
                </a>
                <a href="#about" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> About
                </a>
                <a href="#experience" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Experience
                </a>
                <a href="#projects" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Projects
                </a>
                <a href="#publications" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Publications
                </a>
                <a href="#collaborators" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Collaborators
                </a>
                <Link href="/blog" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Tech Blog
                </Link>
                <a href="#contact" className="text-sm hover:text-[#007ACC] transition-colors flex items-center">
                  <i className="fas fa-chevron-right text-xs mr-2 text-[#007ACC]"></i> Contact
                </a>
              </div>
            </motion.div>
          </div>
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <i className="fas fa-briefcase mr-2 text-[#007ACC]"></i>
                Key Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">EdgeAI</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">Computer Vision</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">IoT Systems</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">LLM/LVM</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">AI Optimization</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">Model Quantization</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">Deep Learning</span>
                <span className="inline-block px-3 py-1 bg-[#007ACC]/20 text-xs rounded-full">AI Research</span>
              </div>
            </motion.div>
          </div>
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-[#007ACC]"></i>
                Liên hệ
              </h3>
              <p className="flex items-start space-x-3 mb-2">
                <i className="fas fa-envelope mt-1 text-[#007ACC]"></i>
                <a href="mailto:tuananh.ai.en@gmail.com" className="text-sm hover:text-[#007ACC] transition-colors">tuananh.ai.en@gmail.com</a>
              </p>
              <p className="flex items-start space-x-3 mb-2">
                <i className="fas fa-phone-alt mt-1 text-[#007ACC]"></i>
                <span className="text-sm">0963334684</span>
              </p>
              <p className="flex items-start space-x-3">
                <i className="fas fa-map-pin mt-1 text-[#007ACC]"></i>
                <span className="text-sm">Hà Nội, Việt Nam</span>
              </p>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          className="border-t border-gray-700 pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">© {new Date().getFullYear()} Phạm Tuấn Anh. All rights reserved.</p>
            
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-[#333] hover:bg-[#007ACC] rounded-full flex items-center justify-center transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true }}
                  aria-label={link.label}
                >
                  <i className={`${link.icon} text-white`}></i>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="bg-[#1a1a1a] py-2 mt-8">
        <div className="container mx-auto px-4">
          <p className="text-xs text-center text-gray-500">
            Designed with <i className="fas fa-heart text-red-500"></i> and built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
