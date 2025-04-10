import { motion } from "framer-motion";

export default function Hero() {
  // Tạo một mảng các lĩnh vực kỹ năng để hiệu ứng typing
  const skills = ["Kỹ sư AI", "Chuyên gia EdgeAI", "Nghiên cứu IoT", "Thị giác máy tính"];

  return (
    <section id="home" className="min-h-screen pt-24 bg-gradient-to-b from-[#E5E5E5]/20 to-white">
      <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
        <motion.div 
          className="md:w-1/2 mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-4 inline-flex items-center px-3 py-1 rounded-full bg-[#007ACC]/10 text-[#007ACC] text-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#007ACC] mr-2 animate-pulse"></span>
            Phạm Tuấn Anh
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="block">Kỹ sư AI</span>
            <motion.span 
              className="block mt-2 text-[#007ACC]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              & Nghiên cứu IoT
            </motion.span>
          </h1>
          
          <motion.p 
            className="text-xl mb-6 text-gray-600 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            Chuyên gia với hơn 3 năm kinh nghiệm phát triển và ứng dụng các giải pháp công nghệ tiên tiến tại điểm giao thoa giữa AI và IoT, đặc biệt là Thị giác máy tính, Mô hình ngôn ngữ lớn và AI tác tử.
          </motion.p>

          <motion.div
            className="mb-6 p-4 bg-gradient-to-r from-[#007ACC]/10 to-transparent rounded-lg border-l-4 border-[#007ACC]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <h3 className="font-bold text-[#007ACC] mb-2 flex items-center">
              <i className="fas fa-handshake mr-2"></i>
              Hợp tác dự án
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Hiện đang tìm kiếm cơ hội hợp tác trong các dự án về <strong>EdgeAI</strong>, <strong>Tối ưu hóa mô hình AI</strong> và <strong>Ứng dụng thị giác máy tính</strong> trong công nghiệp và nông nghiệp. Với nền tảng kiến thức sâu rộng và kinh nghiệm thực tế tại <strong>FPT AI Center</strong> và <strong>PTIT</strong>, tôi có thể đóng góp hiệu quả vào các dự án đòi hỏi chuyên môn cao về AI và IoT.
            </p>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <a 
              href="#contact" 
              className="bg-[#007ACC] text-white px-6 py-3 rounded-md font-medium hover:bg-[#007ACC]/90 transition-colors flex items-center"
            >
              <i className="fas fa-envelope mr-2"></i>
              Liên hệ hợp tác
            </a>
            <a 
              href="#experience" 
              className="border border-[#007ACC] text-[#007ACC] px-6 py-3 rounded-md font-medium hover:bg-[#007ACC]/10 transition-colors flex items-center"
            >
              <i className="fas fa-briefcase mr-2"></i>
              Xem kinh nghiệm
            </a>
            <a 
              href="#projects" 
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors flex items-center"
            >
              <i className="fas fa-laptop-code mr-2"></i>
              Dự án nổi bật
            </a>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap gap-2 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          >
            {skills.map((skill, index) => (
              <motion.span 
                key={index}
                className="bg-[#E5E5E5]/60 px-3 py-1 rounded-full text-sm text-gray-700"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 1.5 + index * 0.1 }}
              >
                {skill}
              </motion.span>
            ))}
            <motion.span
              className="bg-[#007ACC]/20 px-3 py-1 rounded-full text-sm text-[#007ACC] font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 1.9 }}
            >
              <i className="fas fa-certificate mr-1"></i> Chứng chỉ SoftBank AI
            </motion.span>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <motion.div 
              className="absolute -inset-1 bg-[#007ACC]/20 rounded-full blur-md"
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            ></motion.div>
            
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-lg relative bg-gradient-to-br from-[#E5E5E5]/30 to-[#007ACC]/10 flex items-center justify-center">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  duration: 40, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 opacity-10"
              >
                <div className="w-full h-full relative">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i} 
                      className="absolute w-2 h-2 bg-[#007ACC] rounded-full" 
                      style={{ 
                        top: `${50 + 45 * Math.sin(i * Math.PI / 4)}%`, 
                        left: `${50 + 45 * Math.cos(i * Math.PI / 4)}%` 
                      }}
                    ></div>
                  ))}
                </div>
              </motion.div>
              
              <motion.span 
                className="text-6xl text-[#007ACC]/70 font-bold relative z-10"
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                TA
              </motion.span>
            </div>
            
            <motion.div 
              className="absolute top-0 -right-4 w-12 h-12 bg-[#007ACC]/20 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
            >
              <div className="w-8 h-8 bg-[#007ACC] rounded-full flex items-center justify-center text-white">
                <i className="fas fa-brain text-xs"></i>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute bottom-4 -left-4 w-16 h-16 bg-[#007ACC]/20 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.4, duration: 0.5, type: "spring" }}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#007ACC] shadow-md">
                <i className="fas fa-microchip text-lg"></i>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-2 right-10 w-14 h-14 bg-[#007ACC]/20 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.6, duration: 0.5, type: "spring" }}
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#007ACC] shadow-md">
                <i className="fas fa-code text-sm"></i>
              </div>
            </motion.div>

            <motion.div 
              className="absolute -top-10 left-10 p-3 bg-white rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.5 }}
            >
              <div className="text-xs text-gray-700 flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-1"></i>
                <span>Nhận dự án mới từ tháng 5/2025</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-400"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-sm mb-2">Cuộn xuống để khám phá</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <i className="fas fa-chevron-down"></i>
        </motion.div>
      </motion.div>
    </section>
  );
}
