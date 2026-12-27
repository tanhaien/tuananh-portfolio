import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Hero() {
  const skills = [
    "AI Engineer",
    "Agentic AI & MCP",
    "AI Infrastructure",
    "Edge AI & Computer Vision",
  ];

  return (
    <section id="home" className="min-h-screen pt-24 bg-gradient-to-b from-[#E5E5E5]/20 to-white relative">
      <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
        <motion.div
          className="md:w-1/2 mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-4 inline-flex items-center px-3 py-1 rounded-full bg-[#007ACC]/10 text-[#007ACC] text-sm font-medium whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#007ACC] mr-2 animate-pulse"></span>
            AI Engineer · Applied AI &amp; Edge Systems
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-[#2D2D2D] tracking-tight">
            <span className="block">Pham Tuan Anh, MSc, BEng</span>
          </h1>

          <p className="text-lg md:text-xl font-medium text-[#007ACC] mb-5">
            Agentic AI · Edge AI · AI Infrastructure
          </p>

          <motion.p
            className="text-base md:text-lg mb-6 text-gray-600 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            AI Engineer focused on building production LLM/Agentic applications, optimizing Vision and Edge AI models for constrained hardware, and running reproducible serving and observability infrastructure.
          </motion.p>

          <motion.div
            className="mb-6 p-4 bg-gradient-to-r from-[#007ACC]/10 to-transparent rounded-lg border-l-4 border-[#007ACC]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h3 className="font-semibold text-[#007ACC] mb-1.5 flex items-center text-sm">
              <i className="fas fa-terminal mr-2"></i>
              Current Focus
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Multi-service enterprise AI products (billing hard-caps, guardrails, workflow integration), MCP middleware &amp; agent harnesses, and local inference benchmarking with <strong>NVIDIA Triton</strong>, <strong>ONNX Runtime</strong>, and <strong>Prometheus/Grafana</strong>.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a
              href="#projects"
              className="bg-[#007ACC] text-white px-5 py-2.5 rounded-md font-medium hover:bg-[#0069B4] transition-colors inline-flex items-center text-sm whitespace-nowrap"
            >
              <i className="fas fa-laptop-code mr-2"></i>
              Featured Projects
            </a>
            <Link
              href="/blog"
              className="border border-[#007ACC] text-[#007ACC] px-5 py-2.5 rounded-md font-medium hover:bg-[#007ACC]/10 transition-colors inline-flex items-center text-sm whitespace-nowrap"
            >
              <i className="fas fa-newspaper mr-2"></i>
              Tech Blog (EN / VI)
            </Link>
            <a
              href="#contact"
              className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-md font-medium hover:bg-gray-100 transition-colors inline-flex items-center text-sm whitespace-nowrap"
            >
              <i className="fas fa-envelope mr-2"></i>
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-2 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            {skills.map((skill, index) => (
              <motion.span
                key={index}
                className="bg-[#E5E5E5]/60 px-3 py-1 rounded-full text-xs md:text-sm text-gray-700"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.7 + index * 0.08 }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="relative">
            <motion.div
              className="absolute -inset-1 bg-[#007ACC]/20 rounded-full blur-md"
              animate={{
                scale: [1, 1.04, 1],
                opacity: [0.45, 0.75, 0.45],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            ></motion.div>

            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-lg relative bg-white">
              <img
                src="/images/profile/profile-photo.jpg"
                alt="Pham Tuan Anh, MSc, BEng"
                className="w-full h-full object-cover"
              />
            </div>

            <motion.div
              className="absolute top-0 -right-4 w-12 h-12 bg-[#007ACC]/20 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, duration: 0.4, type: "spring" }}
            >
              <div className="w-8 h-8 bg-[#007ACC] rounded-full flex items-center justify-center text-white">
                <i className="fas fa-server text-xs"></i>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-4 -left-4 w-14 h-14 bg-[#007ACC]/20 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.85, duration: 0.4, type: "spring" }}
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#007ACC] shadow-md">
                <i className="fas fa-microchip text-base"></i>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-2 right-10 w-12 h-12 bg-[#007ACC]/20 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.0, duration: 0.4, type: "spring" }}
            >
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-[#007ACC] shadow-md">
                <i className="fas fa-code text-sm"></i>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hidden md:flex absolute bottom-8 left-1/2 transform -translate-x-1/2 flex-col items-center text-gray-400"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="text-xs mb-1.5">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <i className="fas fa-chevron-down text-xs"></i>
        </motion.div>
      </motion.div>
    </section>
  );
}
