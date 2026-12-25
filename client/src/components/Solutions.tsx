import { motion } from "framer-motion";

export default function Solutions() {
  const solutionsData = [
    {
      title: "Tối ưu hóa & Triển khai Edge AI",
      description:
        "Nén, lượng tử hóa (INT8/GGUF/AWQ) và chuyển đổi mô hình sang ONNX Runtime / TensorRT / TFLite để chạy ổn định trên thiết bị nhúng hoặc GPU dung lượng VRAM thấp.",
      icon: "fas fa-microchip",
      technologies: ["Quantization", "Pruning", "ONNX Runtime", "TensorRT", "TFLite"],
      benefits: [
        "Giảm dung lượng và mức chiếm VRAM",
        "Kiểm soát độ trễ suy luận thực tế",
        "Chạy cục bộ không phụ thuộc hoàn toàn vào cloud",
      ],
    },
    {
      title: "AI Serving & Observability",
      description:
        "Dựng cụm serving với NVIDIA Triton (Dynamic Batching) tách biệt mặt phẳng giám sát Prometheus & Grafana Provisioning-as-Code để theo dõi VRAM, queue wait và throughput.",
      icon: "fas fa-server",
      technologies: ["NVIDIA Triton", "Prometheus", "Grafana", "Docker GPU", "Tailscale"],
      benefits: [
        "Cấu hình tái dựng hoàn toàn bằng code",
        "Theo dõi tách bạch queue latency vs compute latency",
        "Giữ log giám sát ngay cả khi node GPU quá tải",
      ],
    },
    {
      title: "Agentic Workflows & MCP Integration",
      description:
        "Xây dựng AI Agent kết nối hệ thống nghiệp vụ qua MCP, tối ưu ngữ cảnh công cụ (lazy schema loading), thiết lập guardrails, phân quyền RBAC và kiểm soát chi phí vận hành.",
      icon: "fas fa-robot",
      technologies: ["LLM Agents", "MCP", "RAG + RBAC", "FastAPI", "Cerbos"],
      benefits: [
        "Giảm phình context khi tích hợp nhiều công cụ",
        "Có cơ chế kiểm soát hạn mức và kiểm thử tự động",
        "Dễ tích hợp vào quy trình n8n / backend hiện có",
      ],
    },
    {
      title: "Thị giác máy tính & Xử lý tài liệu",
      description:
        "Phát triển pipeline nhận diện, phân loại, giám sát hình ảnh và dịch thuật tài liệu kết hợp mô hình nhẹ cho môi trường công nghiệp, nông nghiệp và thiết bị biên.",
      icon: "fas fa-camera",
      technologies: ["Computer Vision", "PyTorch", "OpenCV", "MobileNetV3", "RetinaFace"],
      benefits: [
        "Tối ưu cân bằng giữa độ chính xác và FPS",
        "Có benchmark đo lường rõ ràng trước khi đóng gói",
        "Hỗ trợ xử lý tại chỗ để bảo vệ dữ liệu ảnh gốc",
      ],
    },
    {
      title: "Automation & Data Microservices",
      description:
        "Thiết kế microservice Python bất đồng bộ khai thác nguồn API chính thức (zero-proxy), chuẩn hóa dữ liệu và đẩy cảnh báo tự động sang Telegram / CRM.",
      icon: "fas fa-code-branch",
      technologies: ["Python Async", "Apify Actors", "Telegram Bot", "PostgreSQL", "n8n"],
      benefits: [
        "Chi phí vận hành thấp, không phụ thuộc proxy",
        "Schema đầu ra thống nhất, có test hồi quy",
        "Phù hợp cho pipeline dữ liệu B2B & thông báo tự động",
      ],
    },
    {
      title: "Phân tích chuỗi thời gian & Mô hình thay thế",
      description:
        "Xây dựng mô hình dự báo chuỗi thời gian (TCN-GRU) cho hệ thống năng lượng và mô hình thay thế (Surrogate Modeling) giúp rút ngắn thời gian chạy mô phỏng kỹ thuật.",
      icon: "fas fa-chart-line",
      technologies: ["Time Series", "TCN-GRU", "Surrogate Models", "Python", "MLflow"],
      benefits: [
        "Rút ngắn thời gian tính toán so với mô phỏng truyền thống",
        "Dễ tích hợp vào hệ thống giám sát và cảnh báo",
        "Kiểm chứng bằng tập đánh giá rõ ràng",
      ],
    },
  ];

  return (
    <section id="solutions" className="py-16 md:py-24 bg-[#E5E5E5]/10">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="relative inline-block">
            Mảng Kỹ Thuật &amp; Triển Khai
            <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
          </span>
        </motion.h2>

        <div className="mb-12">
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-4 text-[#2D2D2D] flex items-center">
              <i className="fas fa-cogs text-[#007ACC] mr-3"></i>
              Cách tiếp cận kỹ thuật
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Thay vì chạy theo mô hình lớn nhất, mình tập trung vào việc khớp bài toán thực tế với giới hạn phần cứng, độ trễ và chi phí vận hành: đo baseline trước, tối ưu có kiểm chứng, và đặt giám sát song song ngay từ đầu.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-base font-semibold mb-2 text-[#007ACC] flex items-center">
                  <i className="fas fa-microchip mr-2"></i>
                  Edge AI &amp; Local Inference
                </h4>
                <p className="text-sm text-gray-600">
                  Tối ưu mô hình chạy ổn định trên thiết bị biên, CPU hoặc GPU VRAM giới hạn.
                </p>
              </div>

              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-base font-semibold mb-2 text-[#007ACC] flex items-center">
                  <i className="fas fa-server mr-2"></i>
                  AI Infra &amp; Observability
                </h4>
                <p className="text-sm text-gray-600">
                  Serving, dynamic batching, metrics và provisioning cấu hình hoàn toàn bằng code.
                </p>
              </div>

              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-base font-semibold mb-2 text-[#007ACC] flex items-center">
                  <i className="fas fa-robot mr-2"></i>
                  Agentic Systems &amp; Automation
                </h4>
                <p className="text-sm text-gray-600">
                  Xây dựng workflow AI Agent, MCP server, kiểm soát hạn mức và pipeline dữ liệu có kiểm thử.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionsData.map((solution, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="h-2 bg-[#007ACC]"></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#007ACC]/10 flex items-center justify-center group-hover:bg-[#007ACC]/20 transition-colors">
                    <i className={`${solution.icon} text-[#007ACC] text-lg`}></i>
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-2.5 group-hover:text-[#007ACC] transition-colors">
                  {solution.title}
                </h3>

                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {solution.description}
                </p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {solution.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <ul className="list-none text-xs text-gray-600 space-y-1.5">
                    {solution.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <i className="fas fa-check text-[#007ACC] mt-0.5 mr-2"></i>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
