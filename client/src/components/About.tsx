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
              About
              <div className="absolute bottom-0 left-0 w-1/2 h-1 bg-[#007ACC]"></div>
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              AI Engineer focused on shipping reliable, observable, and resource-efficient ML models and agentic systems in production.
            </p>
            <div className="flex flex-col space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-[#007ACC] w-5"></i>
                <span>Hanoi, Vietnam</span>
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
              <h3 className="text-xl font-semibold mb-3">Professional Summary</h3>
              <p className="text-gray-700 mb-3 leading-relaxed">
                AI Engineer working at a <strong>Global Enterprise AI Center</strong> across multi-service enterprise LLM products, Physical AI surrogate modeling (CFD), Edge AI &amp; Computer Vision optimization, MCP middleware, and local inference infrastructure.
              </p>
              <p className="text-gray-700 leading-relaxed">
                I prefer measurement over hype: declarative Infra-as-Code, reproducible benchmarks, and written incident postmortems so every system can be audited and rebuilt cleanly.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Technical Stack</h3>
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
                  <h4 className="font-medium mb-2 text-[#007ACC]">Languages &amp; Frameworks</h4>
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
              <h3 className="text-xl font-semibold mb-3">Open-Source &amp; Media Highlights</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <p className="leading-relaxed">
                    <strong>OpenAI Codex (Linux sandbox):</strong> Documented an Ubuntu AppArmor / Bubblewrap failure with reproducible commands and kernel audit evidence in{" "}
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
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <p className="leading-relaxed">
                    <strong>QACI Technology PhD Scholarship Offer &amp; Press Feature (Jun 2026):</strong> Interviewed on Chungta.vn on bridging Agentic AI and Edge AI directly with production products (<em>&ldquo;making AI smarter, yet lighter and more practical&rdquo;</em>) and subsequently received a QACI Technology PhD scholarship offer (opted to remain focused on full-time applied industry engineering).{" "}
                    <a
                      href="https://chungta.vn/nguoi-fpt/chuong-trinh-tien-si-cong-nghe-fpt-qua-goc-nhin-nguoi-trong-cuoc-1141599.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#007ACC] hover:underline font-medium"
                    >
                      Read article (VI)
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Education</h3>
              <div className="space-y-4">
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">M.Sc. in Information and Communication Technology</h4>
                  <p className="text-sm text-gray-600 mb-1">
                    Posts and Telecommunications Institute of Technology (PTIT) · 2022 – 2024
                  </p>
                  <p className="text-sm text-gray-700">
                    Thesis focused on lightweight Convolutional Neural Network (CNN) optimization for agricultural image classification on edge hardware.
                  </p>
                </div>
                <div className="bg-[#E5E5E5]/20 p-4 rounded-lg">
                  <h4 className="font-medium">B.Eng. in Information and Communication Technology</h4>
                  <p className="text-sm text-gray-600 mb-1">
                    Posts and Telecommunications Institute of Technology (PTIT) · 2017 – 2022
                  </p>
                  <p className="text-sm text-gray-700">
                    Capstone project on Deep Learning for agricultural image processing.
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
