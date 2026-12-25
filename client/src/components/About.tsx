import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row">
          <motion.div
            className="md:w-1/3 mb-8 md:mb-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4 relative inline-block">
              Giới thiệu
              <div className="absolute bottom-0 left-0 w-1/2 h-1 bg-[#007ACC]"></div>
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Kỹ sư AI tập trung vào việc đưa mô hình học máy và hệ thống tác tử (Agentic AI) chạy ổn định, dễ quan sát và tiết kiệm tài nguyên trong môi trường thực tế.
            </p>
            <div className="flex flex-col space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-[#007ACC] w-5"></i>
                <span>Hà Nội, Việt Nam</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-[#007ACC] w-5"></i>
                <a href="mailto:tuananh.ai.en@gmail.com" className="hover:text-[#007ACC]">
                  tuananh.ai.en@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-[#007ACC] w-5"></i>
                <span>0963334684</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fab fa-github text-[#007ACC] w-5"></i>
                <a
                  href="https://github.com/tanhaien"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#007ACC]"
                >
                  github.com/tanhaien
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-graduation-cap text-[#007ACC] w-5"></i>
                <a
                  href="https://scholar.google.com/citations?user=lc6mGQkAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#007ACC]"
                >
                  Google Scholar
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="md:w-2/3 md:pl-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-3">Tóm tắt chuyên môn</h3>
              <p className="text-gray-700 mb-3 leading-relaxed">
                Kỹ sư AI đang làm việc tại <strong>FPT Software AI Center</strong>, từng tham gia các bài toán từ triển khai sản phẩm trợ lý LLM đa dịch vụ, mô hình thay thế vật lý (CFD Surrogate), tối ưu hóa mô hình Thị giác máy tính &amp; Edge AI cho tới xây dựng công cụ MCP và hạ tầng serving cục bộ.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Mình ưu tiên cách tiếp cận đo đạc bằng số liệu, cấu hình bằng code (Infra-as-Code) và ghi chép lại các sự cố thực tế để hệ thống có thể tái dựng và kiểm chứng rõ ràng.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Kỹ năng &amp; Công nghệ</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">AI / ML &amp; Agentic</h4>
                  <p className="text-sm text-gray-700">
                    LLM / VLM, Agentic Workflows, MCP Middleware, RAG + RBAC, Computer Vision, Time Series, Model Pruning &amp; Quantization (INT8 / GGUF / AWQ)
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Serving &amp; AI Infrastructure</h4>
                  <p className="text-sm text-gray-700">
                    NVIDIA Triton Inference Server, ONNX Runtime, TensorRT, llama.cpp, Docker GPU, Prometheus, Grafana (Provisioning-as-Code), Tailscale
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Ngôn ngữ &amp; Framework</h4>
                  <p className="text-sm text-gray-700">
                    Python (Async), TypeScript, C/C++, PyTorch, TensorFlow Lite, NCNN, CUDA/cuDNN, FastAPI, React, PostgreSQL, Cerbos
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/30 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-[#007ACC]">Edge, Automation &amp; DevOps</h4>
                  <p className="text-sm text-gray-700">
                    Raspberry Pi, NVIDIA Jetson, Embedded IoT, Git, Linux, MLflow, Kubernetes, Apify Actors, n8n, Telegram Bot / Mini App
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-3">Đóng góp mã nguồn mở</h3>
              <div className="bg-[#E5E5E5]/20 p-4 rounded-lg text-sm text-gray-700">
                <p className="leading-relaxed">
                  <strong>OpenAI Codex (Linux sandbox):</strong> Phân tích và báo cáo lỗi tương thích Ubuntu AppArmor / Bubblewrap kèm lệnh tái hiện và bằng chứng kernel audit tại{" "}
                  <a
                    href="https://github.com/openai/codex/issues/29908#issuecomment-6056871870"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#007ACC] hover:underline font-medium"
                  >
                    openai/codex#29908
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Học vấn</h3>
              <div className="space-y-4">
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">Thạc sĩ Công nghệ Thông tin và Truyền thông</h4>
                  <p className="text-sm text-gray-600 mb-1">
                    Học viện Công nghệ Bưu chính Viễn thông (PTIT) · 2022 – 2024
                  </p>
                  <p className="text-sm text-gray-700">
                    Luận văn tập trung vào tối ưu hóa mạng nơ-ron tích chập nhẹ (CNN) cho bài toán phân loại ảnh nông nghiệp trên hạ tầng thiết bị biên.
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">Kỹ sư Công nghệ Thông tin và Truyền thông</h4>
                  <p className="text-sm text-gray-600 mb-1">
                    Học viện Công nghệ Bưu chính Viễn thông (PTIT) · 2017 – 2022
                  </p>
                  <p className="text-sm text-gray-700">
                    Đồ án tốt nghiệp về ứng dụng học sâu trong xử lý ảnh nông nghiệp.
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
