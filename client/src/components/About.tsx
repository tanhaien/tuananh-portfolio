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
              Giới thiệu
              <div className="absolute bottom-0 left-0 w-1/2 h-1 bg-[#007ACC]"></div>
            </h2>
            <p className="text-gray-700 mb-6">
              Nhà nghiên cứu AI & IoT với niềm đam mê phát triển và tối ưu hóa các mô hình AI cho thiết bị edge và hệ thống IoT.
            </p>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-[#007ACC] w-5"></i>
                <span>Long Biên, Hà Nội, Việt Nam</span>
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
              <h3 className="text-xl font-semibold mb-4">Tóm tắt chuyên môn</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Nhà nghiên cứu AI & IoT với hơn 3 năm kinh nghiệm trong lĩnh vực Thị giác máy tính, Mô hình ngôn ngữ lớn, AI tác tử và Khoa học dữ liệu. Thành thạo các kỹ năng Khoa học dữ liệu, Phân tích dữ liệu và phát triển mô hình Học máy. Có kinh nghiệm tối ưu hóa và triển khai các mô hình AI cho các thiết bị IoT trong môi trường sản xuất.
              </p>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Kỹ năng & Lĩnh vực quan tâm</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Lĩnh vực AI & Nghiên cứu</h4>
                  <p className="text-sm text-gray-700">
                    AI tạo sinh, AI tác tử, Mô hình ngôn ngữ lớn, Mô hình ngôn ngữ-thị giác, Thị giác máy tính, Khoa học dữ liệu
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Ngôn ngữ lập trình</h4>
                  <p className="text-sm text-gray-700">
                    Python, C, C++, MicroPython, CircuitPython
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Thiết bị Edge</h4>
                  <p className="text-sm text-gray-700">
                    RaspBerry Pi 3/4, RaspBerry Pi Pico, Arduino Uno
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Framework & Thư viện</h4>
                  <p className="text-sm text-gray-700">
                    TensorFlow Lite, PyTorch, CUDA/CuDNN, TensorRT, ROCm, DirectML, ONNX, NCNN
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Công cụ phát triển</h4>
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
              <h3 className="text-xl font-semibold mb-4">Học vấn</h3>
              <div className="space-y-4">
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">Thạc sĩ Công nghệ Thông tin và Truyền thông</h4>
                  <p className="text-sm text-gray-600 mb-1">Học viện Công nghệ Bưu chính Viễn thông (2022-2024)</p>
                  <p className="text-sm text-gray-700">
                    Luận văn: Học sâu trong xử lý hình ảnh nông nghiệp sử dụng mạng nơ-ron tích chập (CNNs) để phân loại bệnh trên cây trồng, tối ưu hóa kiến trúc CNN cho cơ sở hạ tầng mạng truyền thông.
                  </p>
                  <p className="text-sm text-gray-600 mt-1">GPA dự kiến: 3.2 (Khá giỏi)</p>
                </div>
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">Kỹ sư Công nghệ Thông tin và Truyền thông</h4>
                  <p className="text-sm text-gray-600 mb-1">Học viện Công nghệ Bưu chính Viễn thông (2017-2022)</p>
                  <p className="text-sm text-gray-700">
                    Luận văn: Học sâu trong xử lý hình ảnh nông nghiệp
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
