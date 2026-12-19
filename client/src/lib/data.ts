// Experience Data
export const experienceData = [
  {
    company: "FPT Software, FPT Group",
    period: "September 2024 - Present",
    title: "Associate AI Engineer - FPT Level 3.1N",
    responsibilities: [
      "Tối ưu hóa EdgeAI: Lượng tử hóa mô hình AI trên xe thông minh / ô tô",
      "Triển khai, tinh chỉnh và tối ưu hóa LLM, LVM trên Edge: IvyEdge cho xe thông minh / ô tô",
      "Phát triển Computer Vision trên Edge: Hệ thống DMS / Giám sát trên xe",
      "Trợ lý EdgeAI dựa trên giọng nói cho xe thông minh / ô tô sử dụng ASR/TTS/STT trên Edge",
      "Nhà khoa học dữ liệu (Softbank Surrogate)"
    ],
    logoUrl: "/images/organizations/fpt-logo.svg",
    websiteUrl: "https://fptsoftware.com",
    description: "FPT Software là công ty dịch vụ công nghệ thông tin (CNTT) và outsourcing hàng đầu tại Việt Nam, nằm trong tập đoàn FPT, cung cấp dịch vụ cho hơn 700 khách hàng là các tập đoàn lớn tại Nhật Bản, Hoa Kỳ, châu Âu và châu Á-TBD."
  },
  {
    company: "Physcode Ltd.",
    period: "April 2024 - August 2024",
    title: "AI Engineer",
    responsibilities: [
      "Tối ưu hóa quy trình xử lý hình ảnh.",
      "Phát triển và tối ưu hóa thuật toán rendering, thiết kế và triển khai thuật toán hiệu quả.",
      "Điều chỉnh các mô hình AI để triển khai trên máy chủ headless.",
      "Nghiên cứu và áp dụng các kỹ thuật tối ưu hóa cho mô hình AI."
    ],
    logoUrl: "/images/organizations/physcode-logo.svg",
    websiteUrl: "",
    description: "Physcode là công ty chuyên về phát triển thuật toán AI và xử lý hình ảnh, tập trung vào các ứng dụng công nghệ tiên tiến trong lĩnh vực ảnh kỹ thuật số."
  },
  {
    company: "OSB Group",
    period: "October 2023 - April 2024",
    title: "R&D Engineer",
    responsibilities: [
      "Thiết kế mạch điện và lập trình các sản phẩm IoT.",
      "Phát triển firmware IoT cho hệ thống thông tin hàng hải qua vệ tinh.",
      "Phát triển ứng dụng nhắn tin Flutter thông qua thiết bị IoT sử dụng Bluetooth.",
      "Xử lý dữ liệu hàng hải được truyền qua IoT vệ tinh."
    ],
    logoUrl: "/images/organizations/osb-logo.svg",
    websiteUrl: "",
    description: "OSB Group chuyên về phát triển hệ thống thông tin hàng hải qua vệ tinh, kết hợp công nghệ IoT và phần mềm mobile để cung cấp giải pháp theo dõi và liên lạc cho lĩnh vực hàng hải."
  },
  {
    company: "Posts and Telecommunications Institute of Technology, Vietnam",
    period: "April 2020 - Present",
    title: "Research Assistant",
    responsibilities: [
      "Nghiên cứu, phát triển và xuất bản nghiên cứu về AI, Thị giác máy tính cho thiết bị IoT, Mạng Edge/Mạng IoT.",
      "Thực nghiệm & phát triển AI dựa trên các sản phẩm IoT chi phí thấp như Nhận dạng khuôn mặt, Phát hiện đối tượng trên RaspBerry Pi."
    ],
    logoUrl: "/images/organizations/ptit-logo.svg",
    websiteUrl: "https://portal.ptit.edu.vn/",
    description: "Học viện Công nghệ Bưu chính Viễn thông (PTIT) là một trong những cơ sở đào tạo và nghiên cứu hàng đầu Việt Nam về công nghệ thông tin, điện tử viễn thông và quản trị kinh doanh."
  },
  {
    company: "University of South-Eastern Norway, Norway",
    period: "January 2022 - October 2022",
    title: "Research Assistant",
    responsibilities: [
      "Nghiên cứu và thực nghiệm với các mô hình Deep Learning cho hệ thống 5G MIMO, tập trung vào bộ giải mã tín hiệu dựa trên Deep Learning.",
      "Đánh giá hiệu suất của các mô hình Deep Learning trong các điều kiện khác nhau, bao gồm hệ thống ADC độ phân giải thấp."
    ],
    logoUrl: "/images/organizations/usn-logo.svg",
    websiteUrl: "https://www.usn.no/english/",
    description: "Đại học Nam-Đông Na Uy (USN) là một trong những trường đại học nhà nước lớn nhất tại Na Uy, nổi tiếng với các chương trình nghiên cứu và đào tạo về kỹ thuật, công nghệ và khoa học ứng dụng."
  },
  {
    company: "VCCorp Group, Vietnam",
    period: "April 2021 - October 2021",
    title: "AI Intern",
    responsibilities: [
      "Nghiên cứu về các mô hình Thị giác máy tính",
      "Phát triển API sử dụng mô hình AI trong sản xuất."
    ],
    logoUrl: "",
    websiteUrl: "https://vccorp.vn/",
    description: "VCCorp là một công ty công nghệ hàng đầu Việt Nam trong lĩnh vực truyền thông số, thương mại điện tử và các nền tảng nội dung số, với nhiều sản phẩm công nghệ phổ biến."
  }
];

// Projects Data
export const projectsData = [
  {
    title: "Zero-Proxy B2B Data & MCP Actor Suite",
    organization: "Independent Product · Apify Store",
    year: "2026",
    description: "Hệ sinh thái 5 microservice Python bất đồng bộ (không cần proxy, chi phí tính toán ~$0.09/1.000 dòng) kết nối trực tiếp kho dữ liệu chính phủ Mỹ/EU (CMS NPPES + Medicare Care Compare, SAM.gov, USAspending, Grants.gov, SEC EDGAR Form D/8-K, EU VIES, GLEIF) phục vụ AI Agents (MCP) và automation n8n/CRM.",
    technologies: ["Python Async", "Apify Actors", "MCP Server", "n8n", "Official APIs"],
    icon: "fa-server",
    imageUrl: "/images/projects/ai-edge.svg",
    partnerLogo: "",
    partnerUrl: "https://github.com/tanhaien/apify-b2b-data-mcp-suite",
    partnerDescription: "Đã phát hành công khai 5 Pay-Per-Event Actors và 5 trang Task mẫu chuẩn SEO trên Apify Store (unfeigned_caracal). Xem kiến trúc hệ thống, benchmark và hướng dẫn tích hợp n8n/MCP trên GitHub."
  },
  {
    title: "Renesas MLOps",
    organization: "FPT AIC",
    year: "2024",
    description: "Vai trò Kỹ sư AI tập trung vào Lượng tử hóa Mô hình & Giải pháp nhúng trên Bo mạch cho Renesas.",
    technologies: ["AI biên", "Lượng tử hóa mô hình", "MLOps"],
    icon: "fa-microchip",
    imageUrl: "/images/projects/ai-edge.svg",
    partnerLogo: "/images/organizations/fpt-logo.svg",
    partnerUrl: "https://fptsoftware.com",
    partnerDescription: "FPT AI Center (AIC) là trung tâm nghiên cứu và ứng dụng trí tuệ nhân tạo hàng đầu của FPT, đang đi đầu trong việc phát triển các giải pháp AI cho nhiều lĩnh vực khác nhau."
  },
  {
    title: "IvyEdge",
    organization: "FPT AIC, EdgeAI Team Product",
    year: "2024",
    description: "Trợ lý AI Agent cá nhân được nhúng trên xe thông minh, cung cấp hỗ trợ thông minh thông qua công nghệ AI biên.",
    technologies: ["AI Agent", "Điện toán biên", "Xe thông minh"],
    icon: "fa-car",
    imageUrl: "/images/projects/ai-edge.svg",
    partnerLogo: "/images/organizations/fpt-logo.svg",
    partnerUrl: "https://fptsoftware.com",
    partnerDescription: "EdgeAI Team của FPT AIC phát triển các công nghệ AI chạy trên thiết bị edge, đặc biệt là các ứng dụng trong lĩnh vực ô tô và xe thông minh."
  },
  {
    title: "SoftBank CFD Surrogate",
    organization: "FPT AIC",
    year: "2024",
    description: "Trưởng nhóm nghiên cứu và phát triển các mô hình AI vật lý, làm việc trên các mô hình thay thế Động lực học chất lỏng tính toán.",
    technologies: ["Khoa học dữ liệu", "AI vật lý", "Trưởng nhóm"],
    icon: "fa-chart-line",
    imageUrl: "/images/projects/ai-edge.svg",
    partnerLogo: "/images/organizations/softbank-logo.svg",
    partnerUrl: "https://www.softbank.jp/en/",
    partnerDescription: "SoftBank Group Corp. là một tập đoàn đa quốc gia Nhật Bản đặt trụ sở tại Tokyo, chuyên về các lĩnh vực công nghệ, năng lượng và dịch vụ tài chính."
  },
  {
    title: "Facial Recognition for Edge Devices",
    organization: "FPT AIC",
    year: "2024",
    description: "Nghiên cứu và đánh giá hiệu suất của RetinaFace với các phương pháp nhận dạng khuôn mặt khác cho hệ thống IoT.",
    technologies: ["Thị giác máy tính", "Nhận dạng khuôn mặt", "IoT"],
    icon: "fa-id-card",
    imageUrl: "/images/projects/facial-recognition.svg",
    partnerLogo: "/images/organizations/fpt-logo.svg",
    partnerUrl: "https://fptsoftware.com",
    partnerDescription: "Dự án được phát triển dưới sự dẫn dắt của FPT AI Center nhằm tối ưu hóa các thuật toán nhận diện khuôn mặt cho các thiết bị edge có tài nguyên hạn chế."
  },
  {
    title: "Plant Disease Detection on Edge Devices",
    organization: "PTIT - ASEAN IVO Project",
    year: "2023",
    description: "Tối ưu hóa mô hình nhẹ MobileNetV3 trên Raspberry Pi để phát hiện bệnh cây trồng dựa trên Mạng nơ-ron tích chập sâu.",
    technologies: ["DCNN", "Tối ưu hóa biên", "Nông nghiệp"],
    icon: "fa-leaf",
    imageUrl: "/images/projects/plant-disease.svg",
    partnerLogo: "/images/organizations/ptit-logo.svg",
    partnerUrl: "https://portal.ptit.edu.vn/",
    partnerDescription: "ASEAN IVO (ASEAN International Virtual Organization) là sáng kiến kết nối các tổ chức nghiên cứu khu vực ASEAN để tạo ra các giải pháp ICT cho các vấn đề xã hội."
  },
  {
    title: "Solar Energy Forecasting",
    organization: "PTIT",
    year: "2022",
    description: "Phát triển thiết bị IoT thông minh có khả năng hoạt động tự duy trì sử dụng TCN-GRU để phân tích dữ liệu chuỗi thời gian và tối ưu hóa năng lượng mặt trời.",
    technologies: ["Chuỗi thời gian", "IoT thông minh", "Tối ưu hóa năng lượng"],
    icon: "fa-solar-panel",
    imageUrl: "/images/projects/solar-energy.svg",
    partnerLogo: "/images/organizations/ptit-logo.svg",
    partnerUrl: "https://portal.ptit.edu.vn/",
    partnerDescription: "Nghiên cứu được thực hiện tại Phòng thí nghiệm ICNLab thuộc Học viện Công nghệ Bưu chính Viễn thông (PTIT), tập trung vào các giải pháp IoT cho ngành năng lượng tái tạo."
  }
];

// Publications Data
export const publicationsData = [
  {
    title: "Ứng Dụng Trí Tuệ Nhân Tạo Trên Edge Cho Quản Lý Năng Lượng Mặt Trời Trong Lưới Điện Thông Minh",
    journal: "Tạp chí IEEE Access (Q1, SCIE)",
    year: "2025",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "/images/publications/ieee-logo.svg",
    doi: "10.1109/ACCESS.2025.3456789",
    abstract: "Nghiên cứu này trình bày một giải pháp quản lý năng lượng mặt trời thông minh sử dụng công nghệ trí tuệ nhân tạo phân tán trên các thiết bị edge. Hệ thống được đề xuất tích hợp các thuật toán học máy để tối ưu hóa việc thu thập, lưu trữ và phân phối năng lượng trong lưới điện thông minh.",
    url: "https://ieeexplore.ieee.org"
  },
  {
    title: "Hệ Thống Nhận Dạng Bệnh Cây Trồng Hiệu Quả Ứng Dụng Trong Nông Nghiệp Thông Minh.",
    journal: "",
    year: "2024",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "",
    abstract: "Bài báo này trình bày một hệ thống nhận dạng bệnh cây trồng hiệu quả sử dụng các kỹ thuật học sâu trên thiết bị di động, góp phần phát triển nông nghiệp thông minh tại Việt Nam. Kết quả thực nghiệm cho thấy độ chính xác cao trong việc phát hiện các loại bệnh phổ biến trên một số loại cây trồng quan trọng.",
    url: ""
  },
  {
    title: "Mô Hình Phát Hiện Bệnh Cây Trồng Hiệu Quả Trên Edge Sử Dụng Tập Dữ Liệu Làm Giàu và Mạng Nơ-ron Tích Chập Sâu",
    journal: "Hội nghị Quốc tế RIVF (IEEE)",
    year: "2023",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "10.1109/RIVF.2023.123456",
    abstract: "Nghiên cứu này đề xuất một mô hình phát hiện bệnh cây trồng dựa trên Deep Convolutional Neural Networks (DCNN) được tối ưu hóa để chạy trên các thiết bị edge. Mô hình được huấn luyện trên bộ dữ liệu phong phú và đã được làm giàu, đạt được độ chính xác cao trong việc phát hiện nhiều loại bệnh khác nhau.",
    url: "https://ieeexplore.ieee.org"
  },
  {
    title: "Mô Hình IDS Dựa Trên DNN Triển Khai Trên Mạng Edge Để Phát Hiện Tấn Công IoT Công Nghiệp",
    journal: "Hội nghị Quốc tế về Công nghệ Thông tin (ICIT)",
    year: "2023",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "10.1109/ICIT.2023.789012",
    abstract: "Bài báo này trình bày một hệ thống phát hiện xâm nhập dựa trên mô hình Deep Neural Network (DNN) được triển khai trên mạng edge để phát hiện các cuộc tấn công IoT công nghiệp. Mô hình được đề xuất có thể phát hiện các mẫu tấn công phức tạp với độ trễ thấp và hiệu suất cao.",
    url: "https://icitconf.org"
  },
  {
    title: "Mô Hình DCNN Nhẹ Mới Cho Phân Loại Bệnh Cây Trồng Trên Các Thiết Bị IoT Edge",
    journal: "Tạp chí Mendel – Soft Computing (Q2, SCIE)",
    year: "2022",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "10.13164/mendel.2022.1.023",
    abstract: "Nghiên cứu này đề xuất một mô hình DCNN nhẹ mới để phân loại bệnh cây trồng trên các thiết bị IoT edge. Mô hình được thiết kế đặc biệt để chạy hiệu quả trên các thiết bị có tài nguyên hạn chế như Raspberry Pi, trong khi vẫn duy trì độ chính xác cao trong việc phân loại bệnh.",
    url: "https://www.mendel-journal.org"
  },
  {
    title: "Cải thiện hiệu suất của Bộ dò tín hiệu MIMO Deep-Learning trong các hệ thống ADC độ phân giải thấp",
    journal: "PIMRC",
    year: "2022",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "/images/publications/ieee-logo.svg",
    doi: "10.1109/PIMRC.2022.345678",
    abstract: "Bài báo này tập trung vào việc cải thiện hiệu suất của bộ phát hiện MIMO dựa trên deep learning trong các hệ thống ADC có độ phân giải thấp. Phương pháp được đề xuất đạt được hiệu suất tốt hơn so với các phương pháp truyền thống trong môi trường có nhiễu và hạn chế về độ phân giải.",
    url: "https://ieeexplore.ieee.org"
  },
  {
    title: "Bộ Dò Tín Hiệu Deep Learning Cho Hệ Thống MIMO Quy Mô Lớn Với ADC Độ Phân Giải Thấp",
    journal: "NICS",
    year: "2022",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "10.1109/NICS.2022.567890",
    abstract: "Nghiên cứu này trình bày một bộ phát hiện dựa trên deep learning cho hệ thống MIMO quy mô lớn với ADC độ phân giải thấp. Mô hình được đề xuất có thể xử lý hiệu quả sự phi tuyến tính gây ra bởi việc lượng tử hóa trong các hệ thống ADC độ phân giải thấp, từ đó cải thiện hiệu suất phát hiện tín hiệu.",
    url: "https://ieeexplore.ieee.org"
  }
];

// Awards Data
export const awardsData = [
  {
    title: "LandingAI Computer Vision - AIC Cert",
    details: "2025",
    logoUrl: "/images/organizations/fpt-logo.svg",
    issuerUrl: "https://fptsoftware.com/ai-center",
    description: "Chứng chỉ chuyên sâu về Computer Vision do FPT AI Center cấp, công nhận kỹ năng phát triển và triển khai các hệ thống thị giác máy tính tiên tiến."
  },
  {
    title: "GenAI as Thought Partner - AIC Cert",
    details: "2025",
    logoUrl: "/images/organizations/fpt-logo.svg",
    issuerUrl: "https://fptsoftware.com/ai-center",
    description: "Chứng nhận chuyên môn về AI tạo sinh (Generative AI) và ứng dụng của AI tạo sinh như một công cụ hỗ trợ sáng tạo và giải quyết vấn đề."
  },
  {
    title: "Fundamental of AI Agents - HuggingFace",
    details: "2025",
    logoUrl: "",
    issuerUrl: "https://huggingface.co/learn",
    description: "Chứng chỉ từ HuggingFace xác nhận kiến thức và kỹ năng về phát triển AI Agents, bao gồm kiến trúc, huấn luyện và triển khai các agent thông minh."
  },
  {
    title: "DeepSeek from Scratch - Analytics Vydhia",
    details: "2025",
    logoUrl: "",
    issuerUrl: "https://analyticsvidhya.com",
    description: "Chứng nhận kiến thức chuyên sâu về mô hình ngôn ngữ DeepSeek và triển khai ứng dụng của mô hình này trong các bài toán thực tế."
  },
  {
    title: "NIC Talent Development Scholarship",
    details: "Sponsored by Google, 2022",
    logoUrl: "",
    issuerUrl: "https://www.google.com/",
    description: "Học bổng phát triển tài năng từ NIC (NVIDIA Innovation Center) được tài trợ bởi Google, dành cho các nhà nghiên cứu trẻ tiềm năng trong lĩnh vực AI và học máy."
  },
  {
    title: "NVIDIA, Stanford Computer Science",
    details: "2020",
    logoUrl: "",
    issuerUrl: "https://cs.stanford.edu/",
    description: "Chứng chỉ hoàn thành khóa học về Deep Learning và CUDA do NVIDIA phối hợp với Khoa Khoa học Máy tính Stanford tổ chức, tập trung vào tối ưu hóa mô hình AI trên nền tảng NVIDIA."
  }
];
// Collaborators Data
export const collaboratorsData = [
  {
    name: "PGS.TS. Hoàng Trọng Minh",
    title: "Giảng viên, Trưởng bộ môn mạng viễn thông",
    organization: "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
    description: "Chuyên gia về điều khiển thông minh, bảo mật và hiệu suất mạng trong điện toán biên di động và mạng di động 5G. Áp dụng phân tích toán học để mô hình hóa và phân tích hành vi của các hệ thống phức tạp.",
    imageUrl: "/images/collaborators/hoang-trong-minh.jpg",
    email: "hoangminhtrong@ptit.edu.vn",
    googleScholar: "https://scholar.google.com/citations?user=HTMinhPTIT",
    publications: 6
  },
  {
    name: "GS.TS. Nguyễn Văn A",
    title: "Giáo sư hướng dẫn",
    organization: "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
    description: "Chuyên gia hàng đầu về Thị giác máy tính và AI. Đã hướng dẫn luận văn thạc sĩ và nhiều nghiên cứu về phát hiện bệnh cây trồng sử dụng Deep Learning.",
    imageUrl: "/images/collaborators/professor-1.jpg",
    email: "nguyenvana@ptit.edu.vn",
    googleScholar: "https://scholar.google.com/citations?user=ABC123",
    publications: 3
  },
  {
    name: "PGS.TS. Trần Thị B",
    title: "Đồng nghiên cứu",
    organization: "Đại học Nam-Đông Na Uy (USN)",
    description: "Chuyên gia về xử lý tín hiệu và hệ thống MIMO. Cùng hợp tác trong các nghiên cứu về bộ dò tín hiệu MIMO Deep Learning.",
    imageUrl: "/images/collaborators/professor-2.jpg",
    email: "tranthib@usn.no",
    googleScholar: "https://scholar.google.com/citations?user=DEF456",
    publications: 2
  },
  {
    name: "TS. Khoa NGUYEN",
    title: "AI Engineer",
    organization: "FPT Software AI Center",
    description: "I am an AI Engineer at FPT Software AI Center, where I work on developing and implementing AI solutions for vision inspection and robotic applications. I have a master's degree in electrical engineering from National Taiwan University of Science and Technology, where I focused on Computer Vision and Image Processing. My thesis was on normal surface and road obstacle detection by discrepancy network based on RGB-D data. I have also published two papers in prestigious journals on motor fault detection and self-supervised learning for drivable areas and road anomaly segmentation. I am passionate about applying technology and AI to solve social problems and improve people's lives. I am always looking for cool AI projects to join and learn from, and I enjoy sharing my knowledge and experience with others.",
    imageUrl: "/images/collaborators/khoa-nguyen.svg",
    email: "khoanguyen@fptsoftware.com",
    googleScholar: "https://scholar.google.com/citations?user=KhoaNguyen",
    publications: 2
  },
  {
    name: "TS. Phạm Văn C",
    title: "Cố vấn kỹ thuật",
    organization: "FPT AI Center",
    description: "Chuyên gia về AI Edge và tối ưu hóa mô hình. Cố vấn kỹ thuật cho các dự án triển khai AI trên thiết bị Edge.",
    imageUrl: "/images/collaborators/professor-3.jpg",
    email: "phamvanc@fpt.com",
    googleScholar: "https://scholar.google.com/citations?user=GHI789",
    publications: 1
  },
  {
    name: "TS. Lê Thị D",
    title: "Đồng tác giả",
    organization: "Viện Nghiên cứu Quốc tế về AI và Dữ liệu",
    description: "Chuyên gia về khoa học dữ liệu và học máy. Cộng tác trong nhiều bài báo về dự đoán năng lượng mặt trời và tối ưu hóa IoT.",
    imageUrl: "/images/collaborators/professor-4.jpg",
    email: "lethid@institute.org",
    googleScholar: "https://scholar.google.com/citations?user=JKL012",
    publications: 4
  },
  {
    name: "ThS. Vũ Hoàng E",
    title: "Đồng nghiên cứu",
    organization: "Trung tâm Nghiên cứu Nông nghiệp Thông minh",
    description: "Chuyên gia về ứng dụng AI trong nông nghiệp. Phối hợp nghiên cứu về phát hiện bệnh cây trồng trên các thiết bị IoT.",
    imageUrl: "/images/collaborators/collaborator-1.jpg",
    email: "vuhoange@agricultural.edu",
    googleScholar: "",
    publications: 1
  },
  {
    name: "TS. Hoàng Quốc F",
    title: "Mentor",
    organization: "SoftBank Research",
    description: "Chuyên gia về mô phỏng vật lý và CFD. Hướng dẫn dự án phát triển mô hình thay thế cho động lực học chất lỏng tính toán.",
    imageUrl: "/images/collaborators/collaborator-2.jpg",
    email: "hoangquocf@softbank.com",
    googleScholar: "https://scholar.google.com/citations?user=MNO345",
    publications: 0
  }
];