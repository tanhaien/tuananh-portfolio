import { motion } from "framer-motion";

export default function Solutions() {
  // Dữ liệu giải pháp và công nghệ
  const solutionsData = [
    {
      title: "Tối ưu hóa EdgeAI",
      description: "Hình dung một camera giám sát có thể nhận diện người lạ mà không cần kết nối cloud, hay một thiết bị y tế có thể chẩn đoán ngay lập tức từ hình ảnh X-quang. Chúng tôi biến điều đó thành hiện thực bằng cách nén mô hình AI phức tạp xuống kích thước chỉ bằng vài MB mà vẫn duy trì độ chính xác đáng kinh ngạc.",
      icon: "fas fa-microchip",
      technologies: ["Lượng tử hóa mô hình", "Pruning", "Knowledge Distillation", "TensorFlow Lite", "ONNX Runtime"],
      benefits: ["Giảm 70% dung lượng mô hình", "Tăng tốc độ xử lý 3x", "Giảm tiêu thụ năng lượng trên thiết bị"]
    },
    {
      title: "Thị giác máy tính cho IoT",
      description: "Tưởng tượng một nhà máy nơi máy móc tự phát hiện sản phẩm lỗi, hay một cửa hàng bán lẻ biết chính xác khi nào cần bổ sung hàng lên kệ. Giải pháp thị giác của chúng tôi mang đôi mắt điện tử đến mọi góc của doanh nghiệp, cho phép ra quyết định tức thì ngay tại nơi dữ liệu được tạo ra.",
      icon: "fas fa-camera",
      technologies: ["Computer Vision", "Object Detection", "Image Classification", "OpenCV", "MobileNetV3"],
      benefits: ["Phát hiện đối tượng thời gian thực", "Xử lý hình ảnh tại chỗ", "Hoạt động kể cả khi mất kết nối"]
    },
    {
      title: "AI Agent cho ứng dụng Smart Home",
      description: "Ngôi nhà không chỉ thông minh mà còn hiểu bạn. Hệ thống AI Agent của chúng tôi học từ thói quen, điều chỉnh theo sở thích, và dự đoán nhu cầu của bạn trước cả khi bạn yêu cầu. Đây không đơn thuần là tự động hóa - đó là một trợ lý riêng biết cách tối ưu hóa cuộc sống của bạn, từ nhiệt độ phòng đến lịch tưới cây.",
      icon: "fas fa-home",
      technologies: ["LLM", "Agentic AI", "MQTT", "Home Assistant", "Natural Language Processing"],
      benefits: ["Điều khiển bằng ngôn ngữ tự nhiên", "Học hành vi người dùng", "Tối ưu hóa năng lượng"]
    },
    {
      title: "Hệ thống phân tích dữ liệu IoT",
      description: "Mạng lưới cảm biến IoT của bạn đang tạo ra kho báu dữ liệu, nhưng bạn có đang khai thác được hết giá trị của nó? Chúng tôi biến hàng triệu điểm dữ liệu rời rạc thành những câu chuyện có ý nghĩa và có thể hành động. Từ cảnh báo sớm về sự cố đến tối ưu hóa quy trình, dữ liệu trở thành siêu năng lực của doanh nghiệp bạn.",
      icon: "fas fa-chart-line",
      technologies: ["Data Analytics", "Time Series Analysis", "MQTT", "InfluxDB", "Grafana"],
      benefits: ["Cảnh báo thời gian thực", "Dự đoán sự cố trước khi xảy ra", "Báo cáo trực quan"]
    },
    {
      title: "Hệ thống Camera AI thông minh",
      description: "Trong thời đại quan tâm đến quyền riêng tư, chúng tôi mang đến cách tiếp cận mới về camera giám sát: thông minh đủ để hiểu những gì nó thấy, nhưng chỉ gửi thông tin khi thực sự cần thiết. Công nghệ AI xử lý ngay tại camera, chỉ truyền thông báo mà không phải hình ảnh thô, đảm bảo an ninh mà vẫn tôn trọng quyền riêng tư.",
      icon: "fas fa-video",
      technologies: ["Edge Computing", "Object Detection", "Privacy-preserving AI", "Encryption", "Federated Learning"],
      benefits: ["Chỉ gửi cảnh báo khi phát hiện sự kiện", "Bảo vệ dữ liệu người dùng", "Tiết kiệm băng thông"]
    },
    {
      title: "AI cho nông nghiệp thông minh",
      description: "Từ cánh đồng đến bàn ăn, chúng tôi đang cách mạng hóa cách canh tác. Bằng cách kết hợp dữ liệu từ cảm biến, hình ảnh vệ tinh và dự báo thời tiết, giải pháp của chúng tôi cho phép nông dân đưa ra quyết định chính xác đến từng mét vuông đất. Kết quả? Năng suất cao hơn, ít tác động môi trường hơn, và nguồn thực phẩm bền vững hơn.",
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
              Hành trình kiến tạo giải pháp
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              <span className="text-[#007ACC] font-medium">"Mỗi thách thức là cơ hội để chúng ta cùng sáng tạo một giải pháp đột phá."</span> Trong suốt hành trình của mình, tôi đã chứng kiến cách công nghệ AI và IoT có thể biến đổi hoàn toàn một doanh nghiệp, từ những khó khăn mà họ tưởng chừng không thể vượt qua. 
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Bí quyết không nằm ở việc áp dụng công nghệ phức tạp, mà là khả năng <span className="italic">đưa sức mạnh của AI đến gần hơn với thực tế</span> - nơi các thiết bị edge và ứng dụng IoT hoạt động. Mỗi giải pháp tôi kiến tạo đều hướng đến một mục tiêu: <span className="font-medium">biến những ý tưởng táo bạo của đối tác thành hiện thực, mà không cần đầu tư quá lớn vào hạ tầng phức tạp</span>.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Hãy cùng tôi khám phá cách chúng ta có thể biến dữ liệu thành giá trị thực, tối ưu hóa hiệu suất vận hành của bạn, và xây dựng những giải pháp công nghệ thực sự làm thay đổi cuộc chơi trong lĩnh vực của bạn.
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
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#007ACC]/10 flex items-center justify-center group-hover:bg-[#007ACC]/20 transition-colors">
                    <i className={`${solution.icon} text-[#007ACC] text-xl`}></i>
                  </div>
                  <div className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full font-medium flex items-center">
                    <i className="fas fa-check-circle mr-1"></i>
                    <span>Triển khai ngay</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#007ACC] transition-colors">{solution.title}</h3>
                
                <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                  {solution.description}
                </p>
                
                <div className="mb-5">
                  <h4 className="text-sm font-semibold mb-2 text-gray-700 flex items-center">
                    <i className="fas fa-tools text-gray-500 mr-1"></i>
                    Công nghệ sử dụng:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full hover:bg-gray-200 transition-colors cursor-pointer">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-gray-100 pt-4">
                  <h4 className="text-sm font-semibold mb-2 text-gray-700 flex items-center">
                    <i className="fas fa-star text-yellow-500 mr-1"></i>
                    Lợi ích chính:
                  </h4>
                  <ul className="list-none text-xs text-gray-600 space-y-2">
                    {solution.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <i className="fas fa-circle-check text-[#007ACC] mt-0.5 mr-2"></i>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <a href="#contact" className="text-xs font-medium text-[#007ACC] hover:underline flex items-center justify-center w-full">
                    <i className="fas fa-arrow-right mr-1"></i>
                    <span>Tìm hiểu thêm về giải pháp</span>
                  </a>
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
            Bắt đầu hành trình đổi mới cùng nhau
          </h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            <span className="font-medium">Bạn có một thách thức cần giải quyết? Tôi có kinh nghiệm để biến nó thành cơ hội.</span> Quá trình hợp tác của chúng ta không chỉ dừng lại ở việc cung cấp một giải pháp kỹ thuật - đó là hành trình đồng hành giúp bạn khai phá toàn bộ tiềm năng từ dữ liệu và công nghệ AI/IoT.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            Mỗi dự án đều bắt đầu từ một cuộc trò chuyện đơn giản, nơi chúng ta cùng nhau khám phá:
          </p>
          <ul className="text-gray-700 space-y-2 mb-5 pl-5">
            <li className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              <span>Những thách thức hiện tại mà bạn đang đối mặt</span>
            </li>
            <li className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              <span>Mục tiêu kinh doanh dài hạn bạn muốn đạt được</span>
            </li>
            <li className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              <span>Các giải pháp công nghệ phù hợp nhất với bối cảnh của bạn</span>
            </li>
          </ul>
          <p className="text-gray-700 italic mb-4">
            "Sự thành công của đối tác chính là thước đo cho giá trị của giải pháp chúng ta cùng tạo ra."
          </p>
          <div className="mt-4">
            <a 
              href="#contact" 
              className="inline-flex items-center bg-[#007ACC] text-white px-5 py-2.5 rounded-md hover:bg-[#0069B4] transition-colors group"
            >
              <i className="fas fa-comments mr-2 group-hover:animate-bounce"></i>
              <span>Bắt đầu cuộc trò chuyện ngay hôm nay</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}