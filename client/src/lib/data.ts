// Experience Data
export const experienceData = [
  {
    company: "Global Enterprise AI Center",
    period: "Sep 2024 - Present",
    title: "AI Engineer (Full-time)",
    responsibilities: [
      "Engineering lead on a multi-service enterprise AI assistant platform: designed and shipped a race-safe hard-cap billing guard, contributed to multi-service architecture, QA verification, and security audits.",
      "Built Physical AI surrogate models for Computational Fluid Dynamics (CFD) simulations for an enterprise manufacturing client, achieving a 100/100 Customer Satisfaction Score (CSS).",
      "Led the Computer Vision track for an image-to-document translation pipeline alongside Edge AI perception and monitoring systems.",
      "Optimized and quantized LLM/VLM, ASR/TTS, and Computer Vision workloads for smart-vehicle and embedded SoC targets.",
      "Awarded an A annual performance rating in 2025; adopted agentic coding workflows and automated verification across delivery repositories."
    ],
    logoUrl: "/images/organizations/ai-center-logo.svg",
    websiteUrl: "",
    description: "Enterprise AI center building multi-service LLM platforms, Edge AI systems, Physical AI models, and Computer Vision solutions for global clients."
  },
  {
    company: "Mimosa Technology Ltd",
    period: "Jun 2025 - Present",
    title: "AI Engineer (Contract)",
    responsibilities: [
      "Developed applied AI/ML components and workflow automation tailored to client requirements.",
      "Designed data processing pipelines and packaged production-ready API services."
    ],
    logoUrl: "/images/organizations/mimosa-logo.svg",
    websiteUrl: "",
    description: "Contract engineering focused on applied AI/ML and backend service integration."
  },
  {
    company: "UDATA",
    period: "Mar 2025 - Feb 2026",
    title: "AI Engineer (Contract)",
    responsibilities: [
      "Delivered data engineering and applied AI features under a technical service contract.",
      "Improved runtime reliability, regression testing, and deployment handoffs."
    ],
    logoUrl: "/images/organizations/udata-logo.svg",
    websiteUrl: "",
    description: "Contract engineering covering data pipelines and applied AI systems."
  },
  {
    company: "Physcode Ltd.",
    period: "Apr 2024 - Sep 2024",
    title: "AI Engineer (Full-time)",
    responsibilities: [
      "Optimized image processing pipelines and rendering algorithms for production throughput.",
      "Adapted and deployed AI inference models on headless Linux servers."
    ],
    logoUrl: "/images/organizations/physcode-logo.svg",
    websiteUrl: "",
    description: "Digital imaging and applied AI algorithm engineering."
  },
  {
    company: "OSB Investment and Technology JSC",
    period: "Jan 2023 - Apr 2024",
    title: "R&D / AIoT Engineer (Full-time)",
    responsibilities: [
      "Designed hardware circuits and wrote embedded IoT firmware for maritime satellite communication systems (Iridium Edge Solar, AstroNode, GNSS, 3G/4G).",
      "Built a Flutter mobile messaging application over Bluetooth and processed telemetry transmitted via satellite IoT links."
    ],
    logoUrl: "/images/organizations/osb-logo.svg",
    websiteUrl: "",
    description: "Maritime satellite IoT systems combining embedded hardware, firmware, and mobile software."
  },
  {
    company: "Posts and Telecommunications Institute of Technology (PTIT)",
    period: "Jan 2019 - Aug 2025",
    title: "AI & IoT Collaborator (Part-time)",
    responsibilities: [
      "Prototyped and benchmarked lightweight Deep Learning models for agricultural Computer Vision, solar forecasting, and industrial IoT intrusion detection on Raspberry Pi.",
      "Co-authored peer-reviewed papers published in IEEE Access, IEEE RIVF, Springer ICIT, and Mendel Journal."
    ],
    logoUrl: "/images/organizations/ptit-logo.svg",
    websiteUrl: "https://portal.ptit.edu.vn/",
    description: "Applied Edge AI and low-cost IoT experimentation at PTIT."
  },
  {
    company: "University of South-Eastern Norway (USN)",
    period: "Jan 2022 - Oct 2022",
    title: "AI Collaborator (Part-time)",
    responsibilities: [
      "Experimented with Deep Learning signal detectors for large-scale 5G MIMO wireless systems.",
      "Evaluated model robustness under low-resolution ADC quantization noise (published at IEEE PIMRC and IEEE NICS 2022)."
    ],
    logoUrl: "/images/organizations/usn-logo.svg",
    websiteUrl: "https://www.usn.no/english/",
    description: "Part-time collaboration on Deep Learning signal detection for 5G MIMO systems."
  },
  {
    company: "VCCorp Corporation & Tinasoft Vietnam",
    period: "2019 - 2021",
    title: "AI Engineer Intern",
    responsibilities: [
      "VCCorp (Apr 2021 - Oct 2021): Built Computer Vision prototypes and served inference models via production APIs.",
      "Tinasoft (Jun 2019 - Dec 2019): Optimized Computer Vision inference pipelines using Intel OpenVINO."
    ],
    logoUrl: "/images/organizations/intern-logo.svg",
    websiteUrl: "https://vccorp.vn/",
    description: "Early engineering internships focused on Computer Vision and inference APIs."
  }
];

export interface ProjectItem {
  title: string;
  organization: string;
  year: string;
  description: string;
  technologies: string[];
  icon: string;
  imageUrl?: string;
  partnerLogo?: string;
  partnerUrl?: string;
  partnerLinkLabel?: string;
  articleUrl?: string;
  partnerDescription?: string;
}

export interface CollaboratorItem {
  name: string;
  title: string;
  organization: string;
  description: string;
  imageUrl?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  googleScholar?: string;
  collaborationLabel?: string;
  publications?: number;
}

// Projects Data
export const projectsData: ProjectItem[] = [
  {
    title: "AI Infra Local Lab (Triton + Prometheus/Grafana)",
    organization: "Open-Source Lab · Infra-as-Code",
    year: "2026",
    description: "Two-node local AI Infrastructure lab connected over Tailscale: off-node observability plane (Prometheus + Grafana Provisioning-as-Code) scraping a GTX 1050 Ti 4GB (sm_61) node running NVIDIA Triton 24.07-py3 with ONNX Runtime (IR v10) and Dynamic Batching ([4, 8]).",
    technologies: ["NVIDIA Triton", "ONNX Runtime", "Prometheus", "Grafana", "Docker GPU"],
    icon: "fa-network-wired",
    imageUrl: "/images/blog/architecture-animated.svg",
    partnerLogo: "",
    partnerUrl: "https://github.com/tanhaien/ai-infra-lab",
    articleUrl: "/blog/triton-dynamic-batching-gtx-1050ti",
    partnerDescription: "Stage 02B benchmark (16 concurrent requests): coalesced into 3 GPU batches (avg_batch_size = 5.33), p50 = 16.8 ms, avg_queue = 6.75 ms vs avg_compute = 0.10 ms."
  },
  {
    title: "Real-Time Bilingual Digital Human on a Single 16 GiB GPU",
    organization: "Applied AI Systems · Local WebRTC Stack",
    year: "2026",
    description: "End-to-end local voice-and-avatar pipeline running under CUDA MPS on a single 16 GiB GPU with zero cloud APIs: Silero VAD + Qwen3-ASR (TensorRT), LFM FP8 via vLLM with bilingual EN/VI NumberGuard & Interrupt RPC, streaming OmniVoice / VieNeu early-phrase TTS, and 25 fps Ditto talking-head avatar over LiveKit WebRTC.",
    technologies: ["LiveKit WebRTC", "vLLM FP8", "TensorRT ASR", "CUDA MPS", "Streaming TTS", "25fps Avatar"],
    icon: "fa-video",
    imageUrl: "/images/projects/digital-human.svg",
    partnerLogo: "",
    partnerUrl: "",
    partnerDescription: "Bi-directional audio, synced 25 fps avatar video, live captions, and barge-in turn interruption under a shared GPU lease."
  },
  {
    title: "Enterprise AI Assistant Platform (Multi-Service & Hard-Cap Billing)",
    organization: "Global Enterprise AI Center · Production",
    year: "2026",
    description: "Engineering lead for a multi-service enterprise AI assistant: shipped a concurrency-safe hard-cap billing guard, dynamic environment configuration, QA regression verification, and security audits.",
    technologies: ["Multi-Service AI", "Billing Hard-Cap", "LLM Gateway", "Security Audit", "QA Automation"],
    icon: "fa-shield-alt",
    imageUrl: "/images/projects/enterprise-ai-assistant.svg",
    partnerLogo: "/images/organizations/ai-center-logo.svg",
    partnerUrl: "",
    partnerDescription: "Production enterprise platform work summarized at an architectural level in compliance with NDA."
  },
  {
    title: "Qwen3.6-35B MoE Local Inference Benchmark",
    organization: "Open-Source Benchmark",
    year: "2026",
    description: "Reproducible evaluation running a 35B-parameter Mixture-of-Experts model (~3B active per token) on a consumer RTX 3060 12GB + 32GB DDR4 setup via --n-cpu-moe offloading and MTP speculative decoding.",
    technologies: ["LLM Optimization", "MoE", "MTP Speculative Decoding", "llama.cpp", "RTX 3060 12GB"],
    icon: "fa-tachometer-alt",
    imageUrl: "/images/projects/qwen-moe-benchmark.svg",
    partnerLogo: "",
    partnerUrl: "https://github.com/tanhaien/qwen-moe-benchmark",
    partnerDescription: "Verified 75 tok/s average (87.5 tok/s peak) with published configs and full benchmark logs."
  },
  {
    title: "Tool Attention MCP Middleware",
    organization: "Open-Source · Agentic Tooling",
    year: "2026",
    description: "Lightweight MCP middleware tackling the 'MCP Tax' through Tool Attention routing and lazy schema loading based on arXiv:2604.21816, compatible with standard MCP clients.",
    technologies: ["MCP", "Python", "Agent Harness", "Tool Routing", "Context Optimization"],
    icon: "fa-project-diagram",
    imageUrl: "/images/projects/tool-attention-mcp.svg",
    partnerLogo: "",
    partnerUrl: "https://github.com/tanhaien/tool-attention-mcp",
    partnerDescription: "Upstream 120-tool reference benchmark reports 91.9% lower marginal schema payload per turn."
  },
  {
    title: "Zero-Proxy B2B Data & MCP Actor Suite + Deal Radar Bot",
    organization: "Independent Product · Apify Store & Telegram",
    year: "2026",
    description: "Five async Python microservices (~$0.09 compute per 1,000 rows, zero proxies) querying official US/EU public registries (CMS NPPES x Medicare, SAM.gov, USAspending, Grants.gov, SEC EDGAR Form D/8-K, EU VIES, GLEIF), paired with a Telegram Bot & Mini App.",
    technologies: ["Python Async", "Apify Actors", "MCP Server", "Telegram Mini App", "n8n"],
    icon: "fa-server",
    imageUrl: "/images/projects/b2b-data-mcp.svg",
    partnerLogo: "",
    partnerUrl: "https://github.com/tanhaien/apify-b2b-data-mcp-suite",
    partnerDescription: "5 live Pay-Per-Event Actors on Apify Store (unfeigned_caracal) integrated with b2b-deal-radar-bot and MCP/n8n workflows."
  },
  {
    title: "Physical AI Surrogate Modeling (CFD)",
    organization: "Global Enterprise AI Center · Enterprise Delivery",
    year: "2025",
    description: "Developed neural surrogate models accelerating Computational Fluid Dynamics (CFD) evaluations for an international enterprise partner, significantly reducing simulation turnaround time.",
    technologies: ["Physical AI", "Surrogate Modeling", "PyTorch", "Scientific ML"],
    icon: "fa-chart-line",
    imageUrl: "/images/projects/cfd-surrogate.svg",
    partnerLogo: "/images/organizations/ai-center-logo.svg",
    partnerUrl: "",
    partnerDescription: "Delivered with a 100/100 Customer Satisfaction Score (CSS) in 2025."
  },
  {
    title: "Edge AI, Quantization & Document Vision Systems",
    organization: "Global Enterprise AI Center · Automotive & Embedded",
    year: "2024 - 2025",
    description: "Production Edge AI and Vision engagements: embedded model quantization and MLOps pipelines, smart-vehicle assistant prototypes, IoT face recognition benchmarks (RetinaFace), and solo Computer Vision ownership for an image-to-document translation system.",
    technologies: ["Edge AI", "INT8 Quantization", "Computer Vision", "MLOps", "ONNX / TensorRT"],
    icon: "fa-car",
    imageUrl: "/images/projects/edge-vision-quant.svg",
    partnerLogo: "/images/organizations/ai-center-logo.svg",
    partnerUrl: "",
    partnerDescription: "Focused on shrinking model footprint and meeting tight latency budgets on constrained edge targets."
  },
  {
    title: "RBAC-RAG ERP & Offline VLM CPU Optimization",
    organization: "Open-Source · Full-Stack AI & Edge",
    year: "2026",
    description: "ERP application combining Retrieval-Augmented Generation (RAG) with Cerbos RBAC access control (FastAPI + React + PostgreSQL + Docker), alongside methodical offline CPU latency and peak-RAM benchmarks for SmolVLM-256M-Instruct.",
    technologies: ["FastAPI", "React", "PostgreSQL", "Cerbos RBAC", "VLM on CPU"],
    icon: "fa-database",
    imageUrl: "/images/projects/rbac-rag-vlm.svg",
    partnerLogo: "",
    partnerUrl: "https://github.com/tanhaien/ai-erp-with-rag",
    partnerDescription: "Open-source repositories: ai-erp-with-rag and vlm-cpu-optimization on GitHub."
  },
  {
    title: "Compressed Solar Forecast & Plant Disease Detection on Edge",
    organization: "PTIT · IEEE Published",
    year: "2022 - 2025",
    description: "Compressed TCN-GRU solar forecasting model (80% pruning + INT8 quantization, R² 91.1% with EEMD decomposition) and lightweight MobileNetV3 plant disease classifier deployed on Raspberry Pi (ASEAN IVO project).",
    technologies: ["TCN-GRU", "INT8 Quantization", "Pruning 80%", "MobileNetV3", "Raspberry Pi"],
    icon: "fa-solar-panel",
    imageUrl: "/images/projects/solar-edge.svg",
    partnerLogo: "/images/organizations/ptit-logo.svg",
    partnerUrl: "https://github.com/tanhaien/compressed-solar-forecast-edge",
    partnerDescription: "Published in IEEE Access (2025), IEEE RIVF (2023), and Mendel Journal (2022)."
  }
];

// Publications Data (preserved; verified real DOIs applied)
export const publicationsData = [
  {
    title: "Leveraging Edge Intelligence for Solar Energy Management in Smart Grids",
    journal: "IEEE Access (Q1, SCIE)",
    year: "2025",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "/images/publications/ieee-logo.svg",
    doi: "10.1109/ACCESS.2025.3570595",
    abstract: "Presents a compressed deep learning approach (80% pruning + INT8 quantization) for edge-deployed solar energy forecasting and smart-grid management.",
    url: "https://doi.org/10.1109/ACCESS.2025.3570595"
  },
  {
    title: "An IDS-Based DNN Model Deployed on the Edge Network to Detect Industrial IoT Attacks",
    journal: "Springer ICITconf (ICIT)",
    year: "2023",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "10.1007/978-3-031-46749-3_29",
    abstract: "Evaluates a low-latency Deep Neural Network intrusion detection system deployed directly on edge networks to identify industrial IoT attacks.",
    url: "https://doi.org/10.1007/978-3-031-46749-3_29"
  },
  {
    title: "Efficient Edge Plant Disease Detection Using Enriched Datasets and Deep Convolutional Neural Networks",
    journal: "IEEE RIVF International Conference",
    year: "2023",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "/images/publications/ieee-logo.svg",
    doi: "",
    abstract: "Proposes an edge-optimized DCNN pipeline trained on enriched agricultural datasets for accurate plant disease detection on constrained hardware.",
    url: "https://scholar.google.com/citations?user=lc6mGQkAAAAJ&hl=en"
  },
  {
    title: "A Lightweight DCNN Architecture for Plant Disease Classification on IoT Edge Devices",
    journal: "Mendel — Soft Computing Journal (Q2, SCIE)",
    year: "2022",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "",
    doi: "",
    abstract: "Designs a compact convolutional architecture tailored for real-time crop disease classification on low-power Raspberry Pi edge nodes.",
    url: "https://scholar.google.com/citations?user=lc6mGQkAAAAJ&hl=en"
  },
  {
    title: "Improving Performance of Large-Scale MIMO Detector Via A Proposed Two-Step Deep-Learning Architecture",
    journal: "IEEE PIMRC",
    year: "2022",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "/images/publications/ieee-logo.svg",
    doi: "10.1109/PIMRC54779.2022.9977645",
    abstract: "Introduces a two-step Deep Learning detector improving symbol recovery performance in noisy large-scale MIMO channels.",
    url: "https://doi.org/10.1109/PIMRC54779.2022.9977645"
  },
  {
    title: "Deep Learning Detector for Large-Scale MIMO Systems with Low-Resolution ADCs",
    journal: "IEEE NICS",
    year: "2022",
    imageUrl: "/images/publications/research-paper.svg",
    journalLogo: "/images/publications/ieee-logo.svg",
    doi: "10.1109/NICS56915.2022.10013385",
    abstract: "Addresses non-linear quantization distortion in large-scale MIMO receivers equipped with low-resolution analog-to-digital converters.",
    url: "https://doi.org/10.1109/NICS56915.2022.10013385"
  }
];

// Honors, Media & Certifications Data
export const awardsData = [
  {
    title: "QACI Technology PhD Scholarship Offer & Press Feature",
    details: "Chungta.vn Feature · Jun – Dec 2026",
    logoUrl: "/images/organizations/ai-center-logo.svg",
    issuerUrl: "https://chungta.vn/nguoi-fpt/chuong-trinh-tien-si-cong-nghe-fpt-qua-goc-nhin-nguoi-trong-cuoc-1141599.html",
    linkLabel: "Read Chungta.vn Feature",
    description: "Interviewed on Chungta.vn sharing an engineering perspective on bridging Agentic AI and Edge AI with production systems, and subsequently received a QACI Technology PhD scholarship offer (opted to stay focused on full-time applied AI engineering)."
  },
  {
    title: "Annual A Performance Rating & CSS 100/100 Delivery",
    details: "Enterprise AI Center · 2025",
    logoUrl: "/images/organizations/ai-center-logo.svg",
    issuerUrl: "",
    linkLabel: "",
    description: "Earned an A annual performance rating and delivered a 100/100 Customer Satisfaction Score (CSS) on the Physical AI CFD Surrogate Modeling engagement."
  },
  {
    title: "NVIDIA GenAI LLMs Training Program",
    details: "NVIDIA · 2025",
    logoUrl: "",
    issuerUrl: "https://www.nvidia.com/en-us/training/",
    linkLabel: "Program",
    description: "Completed NVIDIA's technical training curriculum on Large Language Models and Generative AI deployment."
  },
  {
    title: "Aptis ESOL B2 English Certification",
    details: "British Council · 2026",
    logoUrl: "",
    issuerUrl: "https://www.britishcouncil.org/exam/aptis",
    linkLabel: "Certification",
    description: "B2 English proficiency certification supporting international engineering collaboration and technical writing."
  },
  {
    title: "LandingAI Computer Vision & GenAI Certifications",
    details: "LandingAI · 2025",
    logoUrl: "/images/organizations/ai-center-logo.svg",
    issuerUrl: "",
    linkLabel: "",
    description: "Completed LandingAI Computer Vision and GenAI as Thought Partner technical certifications."
  },
  {
    title: "Fundamental of AI Agents — HuggingFace",
    details: "HuggingFace · 2025",
    logoUrl: "",
    issuerUrl: "https://huggingface.co/learn",
    linkLabel: "Course",
    description: "Certification covering tool-calling architectures, agent orchestration, and evaluation fundamentals."
  },
  {
    title: "NIC Talent Development Scholarship",
    details: "Sponsored by Google · 2022",
    logoUrl: "",
    issuerUrl: "https://www.google.com/",
    linkLabel: "Program",
    description: "Awarded the National Innovation Center (NIC) Talent Development Scholarship sponsored by Google."
  }
];

// Collaborators Data
export const collaboratorsData: CollaboratorItem[] = [
  {
    name: "Dr. Khoa NGUYEN",
    title: "AI Engineer",
    organization: "Global Enterprise AI Center",
    description: "AI Engineer focusing on vision inspection, RGB-D surface/obstacle detection, motor fault detection, and robotic perception applications. M.Sc. in Electrical Engineering from National Taiwan University of Science and Technology.",
    imageUrl: "/images/collaborators/khoa-nguyen.svg",
    collaborationLabel: "Edge AI & Robotic Perception",
    googleScholar: "https://scholar.google.com/citations?user=KhoaNguyen",
    publications: 2
  }
];
