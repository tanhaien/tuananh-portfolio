import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row">
          <motion.div 
            className="md:w-1/3 mb-8 md:mb-0"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4 relative inline-block">
              About Me
              <div className="absolute bottom-0 left-0 w-1/2 h-1 bg-[#007ACC]"></div>
            </h2>
            <p className="text-gray-700 mb-6">
              AI & IoT Researcher with a passion for developing and optimizing AI models for edge devices and IoT systems.
            </p>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-[#007ACC] w-5"></i>
                <span>Long Bien, Hanoi, Vietnam</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-[#007ACC] w-5"></i>
                <a href="mailto:tuananh.ai.en@gmail.com" className="hover:text-[#007ACC]">tuananh.ai.en@gmail.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-[#007ACC] w-5"></i>
                <span>0963334684</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-graduation-cap text-[#007ACC] w-5"></i>
                <a href="https://scholar.google.com/citations?user=lc6mGQkAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-[#007ACC]">
                  Google Scholar
                </a>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="md:w-2/3 md:pl-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Professional Summary</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                AI & IoT Researcher with 3+ years of experience in Computer Vision, Large Language Models, Agentic AI and Data Science. Proficient in Data Science skills, Data Analysis and Machine Learning model development. Experienced in optimizing and deploying AI models for IoT devices in production.
              </p>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Skills & Interests</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">AI & Research Interests</h4>
                  <p className="text-sm text-gray-700">
                    Generative AI, Agentic AI, Large Language Models, Vision Language Models, Computer Vision, Data Science
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Programming Languages</h4>
                  <p className="text-sm text-gray-700">
                    Python, C, C++, MicroPython, CircuitPython
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Edge Devices</h4>
                  <p className="text-sm text-gray-700">
                    RaspBerry Pi 3/4, RaspBerry Pi Pico, Arduino Uno
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Frameworks & Libraries</h4>
                  <p className="text-sm text-gray-700">
                    TensorFlow Lite, PyTorch, CUDA/CuDNN, TensorRT, ROCm, DirectML, ONNX, NCNN
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Development Tools</h4>
                  <p className="text-sm text-gray-700">
                    WSL2, VSCode, LLM Agent, Git, Docker, MLFlow, Kubernetes, K8S
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">API & Backend</h4>
                  <p className="text-sm text-gray-700">
                    FastAPI, Streamlit, HuggingFace
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Education</h3>
              <div className="space-y-4">
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">Master's Degree in Information and Communication Technology</h4>
                  <p className="text-sm text-gray-600 mb-1">Posts and Telecommunications Institute of Technology (2022-2024)</p>
                  <p className="text-sm text-gray-700">
                    Thesis: Deep Learning in Agricultural Image Processing using convolutional neural networks (CNNs) for disease classification in crops, optimizing CNN architectures for communication Network infrastructure.
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Expected GPA: 3.2 (Very Good)</p>
                </div>
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">Engineer's Degree in Information and Communication Technology</h4>
                  <p className="text-sm text-gray-600 mb-1">Posts and Telecommunications Institute of Technology (2017-2022)</p>
                  <p className="text-sm text-gray-700">
                    Thesis: Deep Learning in Agricultural Image Processing
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
