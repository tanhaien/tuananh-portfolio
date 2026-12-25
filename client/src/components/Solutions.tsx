import { motion } from "framer-motion";

export default function Solutions() {
  const solutionsData = [
    {
      title: "Edge AI Optimization & Deployment",
      description:
        "Model compression, quantization (INT8 / GGUF / AWQ), and runtime conversion to ONNX Runtime, TensorRT, or TFLite for embedded targets and low-VRAM GPUs.",
      icon: "fas fa-microchip",
      technologies: ["Quantization", "Pruning", "ONNX Runtime", "TensorRT", "TFLite"],
      benefits: [
        "Smaller model footprint and controlled VRAM usage",
        "Measured latency under strict hardware ceilings",
        "Offline local execution without cloud lock-in",
      ],
    },
    {
      title: "AI Serving & Observability",
      description:
        "Deploying NVIDIA Triton (Dynamic Batching) paired with an off-node Prometheus and Grafana Provisioning-as-Code stack tracking VRAM, queue wait, and throughput.",
      icon: "fas fa-server",
      technologies: ["NVIDIA Triton", "Prometheus", "Grafana", "Docker GPU", "Tailscale"],
      benefits: [
        "Declarative configurations rebuilt in one command",
        "Clear split between queue wait and compute latency",
        "Observability survives GPU host OOMs or crashes",
      ],
    },
    {
      title: "Agentic Workflows & MCP Integration",
      description:
        "Building tool-using AI agents connected via MCP, lazy schema loading to cut context bloat, RBAC policy checks, and race-safe cost/billing guardrails.",
      icon: "fas fa-robot",
      technologies: ["LLM Agents", "MCP", "RAG + RBAC", "FastAPI", "Cerbos"],
      benefits: [
        "Lower marginal token overhead across large toolsets",
        "Hard-cap cost controls and automated regression tests",
        "Clean integration with n8n and existing backend APIs",
      ],
    },
    {
      title: "Computer Vision & Document Pipelines",
      description:
        "End-to-end detection, classification, visual inspection, and document image translation pipelines engineered for industrial, agricultural, and edge constraints.",
      icon: "fas fa-camera",
      technologies: ["Computer Vision", "PyTorch", "OpenCV", "MobileNetV3", "RetinaFace"],
      benefits: [
        "Balanced accuracy-to-FPS trade-offs",
        "Reproducible benchmarks before packaging",
        "On-device processing to preserve image privacy",
      ],
    },
    {
      title: "Automation & Data Microservices",
      description:
        "Async Python microservices querying official public APIs (zero proxies), normalizing records into CRM-ready schemas, and pushing live alerts to Telegram or webhooks.",
      icon: "fas fa-code-branch",
      technologies: ["Python Async", "Apify Actors", "Telegram Bot", "PostgreSQL", "n8n"],
      benefits: [
        "Predictable low compute cost without proxy overhead",
        "Structured schemas backed by automated test suites",
        "Ready for B2B deal pipelines and real-time triggers",
      ],
    },
    {
      title: "Time-Series & Surrogate Modeling",
      description:
        "Hybrid time-series forecasting (TCN-GRU) for smart energy and Physical AI surrogate models that accelerate engineering simulation workflows.",
      icon: "fas fa-chart-line",
      technologies: ["Time Series", "TCN-GRU", "Surrogate Models", "Python", "MLflow"],
      benefits: [
        "Faster iteration compared to full physics solvers",
        "Straightforward integration with monitoring dashboards",
        "Validated against held-out quantitative metrics",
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
            Engineering Capabilities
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
              Engineering Approach
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Instead of chasing the largest model, I match real product problems to hardware, latency, and cost constraints: establish a clean baseline first, optimize with verifiable benchmarks, and wire observability from day one.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-base font-semibold mb-2 text-[#007ACC] flex items-center">
                  <i className="fas fa-microchip mr-2"></i>
                  Edge AI &amp; Local Inference
                </h4>
                <p className="text-sm text-gray-600">
                  Optimizing models to run reliably on embedded targets, CPUs, or low-VRAM GPUs.
                </p>
              </div>

              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-base font-semibold mb-2 text-[#007ACC] flex items-center">
                  <i className="fas fa-server mr-2"></i>
                  AI Infra &amp; Observability
                </h4>
                <p className="text-sm text-gray-600">
                  Serving, dynamic batching, telemetry, and infrastructure provisioned as code.
                </p>
              </div>

              <div className="bg-[#007ACC]/5 p-5 rounded-lg border-l-4 border-[#007ACC]">
                <h4 className="text-base font-semibold mb-2 text-[#007ACC] flex items-center">
                  <i className="fas fa-robot mr-2"></i>
                  Agentic Systems &amp; Automation
                </h4>
                <p className="text-sm text-gray-600">
                  Building AI agent workflows, MCP servers, cost guardrails, and tested data pipelines.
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
