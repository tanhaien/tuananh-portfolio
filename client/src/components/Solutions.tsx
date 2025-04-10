import { motion } from "framer-motion";

export default function Solutions() {
  // Dữ liệu giải pháp và công nghệ
  const solutionsData = [
    {
      title: "Tối ưu hóa EdgeAI",
      description: "Giải pháp tối ưu hóa mô hình AI để chạy trên các thiết bị edge với hiệu suất cao và độ trễ thấp.",
      icon: "fas fa-microchip",
      technologies: ["Lượng tử hóa mô hình", "Pruning", "Knowledge Distillation", "TensorFlow Lite", "ONNX Runtime"],
      benefits: ["Giảm 70% dung lượng mô hình", "Tăng tốc độ xử lý 3x", "Giảm tiêu thụ năng lượng trên thiết bị"]
    },
    {
      title: "Thị giác máy tính cho IoT",
      description: "Giải pháp thị giác máy tính nhẹ, chạy trực tiếp trên thiết bị IoT và edge device.",
      icon: "fas fa-camera",
      technologies: ["Computer Vision", "Object Detection", "Image Classification", "OpenCV", "MobileNetV3"],
      benefits: ["Phát hiện đối tượng thời gian thực", "Xử lý hình ảnh trên thiết bị", "Không cần kết nối cloud"]
    },
    {
      title: "AI Agent cho ứng dụng Smart Home",
      description: "Hệ thống AI Agent thông minh giúp điều khiển và tự động hóa các thiết bị IoT trong nhà thông minh.",
      icon: "fas fa-home",
      technologies: ["LLM", "Agentic AI", "MQTT", "Home Assistant", "Natural Language Processing"],
      benefits: ["Điều khiển bằng ngôn ngữ tự nhiên", "Học hành vi người dùng", "Tối ưu hóa năng lượng"]
    },
    {
      title: "Hệ thống phân tích dữ liệu IoT",
      description: "Giải pháp thu thập, phân tích và trực quan hóa dữ liệu từ mạng lưới cảm biến IoT.",
      icon: "fas fa-chart-line",
      technologies: ["Data Analytics", "Time Series Analysis", "MQTT", "InfluxDB", "Grafana"],
      benefits: ["Đưa ra cảnh báo thời gian thực", "Dự đoán sự cố trước khi xảy ra", "Báo cáo trực quan"]
    },
    {
      title: "Hệ thống Camera AI thông minh",
      description: "Giải pháp Camera tích hợp AI xử lý hình ảnh trực tiếp tại biên, bảo vệ quyền riêng tư của người dùng.",
      icon: "fas fa-video",
      technologies: ["Edge Computing", "Object Detection", "Privacy-preserving AI", "Encryption", "Federated Learning"],
      benefits: ["Chỉ gửi cảnh báo khi phát hiện sự kiện", "Bảo vệ dữ liệu người dùng", "Tiết kiệm băng thông"]
    },
    {
      title: "AI cho nông nghiệp thông minh",
      description: "Giải pháp sử dụng AI và IoT trong nông nghiệp để giám sát, phân tích và tối ưu hóa quy trình canh tác.",
      icon: "fas fa-leaf",
      technologies: ["Computer Vision", "IoT Sensors", "Decision Support Systems", "Crop Disease Detection", "Weather Analysis"],
      benefits: ["Phát hiện sớm dịch bệnh", "Tối ưu việc sử dụng phân bón và nước", "Tăng năng suất cây trồng"]
    }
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
            Công nghệ & Giải pháp
            <div className="absolute bottom-0 left-0 right-0 mx-auto w-1/4 h-1 bg-[#007ACC]"></div>
          </span>
        </motion.h2>
        
        <div className="mb-12">
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-[#2D2D2D] flex items-center">
              <i className="fas fa-lightbulb text-[#007ACC] mr-3"></i>
              Lĩnh vực giải pháp
            </h3>
            <p className="text-gray-700 mb-6">
              Tôi chuyên cung cấp các giải pháp AI và IoT tối ưu, tập trung vào việc đưa sức mạnh của AI đến gần hơn với các thiết bị edge và ứng dụng IoT. Các giải pháp của tôi được thiết kế để vừa mang lại hiệu suất cao, vừa đảm bảo tính bảo mật và tối ưu hóa tài nguyên.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-lg font-medium mb-3 text-[#007ACC] flex items-center">
                  <i className="fas fa-microchip mr-2"></i>
                  Edge AI
                </h4>
                <p className="text-sm text-gray-600">
                  Tối ưu hóa mô hình AI để chạy trên các thiết bị có tài nguyên hạn chế, từ camera thông minh đến các cảm biến IoT.
                </p>
              </div>
              
              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-lg font-medium mb-3 text-[#007ACC] flex items-center">
                  <i className="fas fa-eye mr-2"></i>
                  Computer Vision
                </h4>
                <p className="text-sm text-gray-600">
                  Các hệ thống thị giác máy tính hiệu suất cao cho các ứng dụng giám sát, phân tích và tự động hóa dựa trên hình ảnh.
                </p>
              </div>
              
              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-lg font-medium mb-3 text-[#007ACC] flex items-center">
                  <i className="fas fa-robot mr-2"></i>
                  AI Agents
                </h4>
                <p className="text-sm text-gray-600">
                  Xây dựng các agent AI thông minh có khả năng tự ra quyết định, học hỏi và thích nghi với môi trường.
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
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="h-3 bg-[#007ACC]"></div>
              <div className="p-6">
                <div className="w-12 h-12 rounded-full bg-[#007ACC]/10 flex items-center justify-center mb-4 group-hover:bg-[#007ACC]/20 transition-colors">
                  <i className={`${solution.icon} text-[#007ACC] text-xl`}></i>
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#007ACC] transition-colors">{solution.title}</h3>
                
                <p className="text-gray-600 mb-4 text-sm">
                  {solution.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-gray-700">Công nghệ sử dụng:</h4>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-gray-700">Lợi ích:</h4>
                  <ul className="list-disc text-xs text-gray-600 pl-4 space-y-1">
                    {solution.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-12 bg-gradient-to-r from-[#007ACC]/10 to-transparent p-6 rounded-lg border-l-4 border-[#007ACC]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4 text-[#007ACC] flex items-center">
            <i className="fas fa-handshake mr-2"></i>
            Hợp tác phát triển giải pháp
          </h3>
          <p className="text-gray-700">
            Tôi luôn mở cho các cơ hội hợp tác phát triển giải pháp AI và IoT tùy chỉnh theo nhu cầu cụ thể của đối tác. Nếu bạn đang tìm kiếm một giải pháp công nghệ tiên tiến cho doanh nghiệp hoặc dự án của mình, hãy liên hệ để chúng ta cùng thảo luận về các khả năng hợp tác.
          </p>
          <div className="mt-4">
            <a 
              href="#contact" 
              className="inline-flex items-center text-[#007ACC] font-medium hover:underline"
            >
              <i className="fas fa-arrow-right mr-2"></i>
              Liên hệ ngay để thảo luận
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}