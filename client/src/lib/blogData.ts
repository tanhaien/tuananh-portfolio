import type { BlogLang } from "@/hooks/use-blog-lang";

export interface BlogDiagram {
  src: string;
  alt: string;
  caption: string;
}

export interface BlogCodeBlock {
  label: string;
  language: string;
  code: string;
}

export interface BlogMetricCard {
  label: string;
  value: string;
  detail: string;
}

export interface BlogPostmortem {
  id: string;
  title: string;
  symptom: string;
  diagnostic: string;
  rootCause: string;
  fix: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: {
    title: string;
    body: string;
  };
  diagram?: BlogDiagram;
  bullets?: string[];
  code?: BlogCodeBlock;
  table?: {
    headers: string[];
    rows: string[][];
  };
  postmortems?: BlogPostmortem[];
}

export interface BlogLocaleContent {
  title: string;
  subtitle: string;
  readTime: string;
  summary: string;
  keyMetrics: BlogMetricCard[];
  sections: BlogSection[];
}

export interface BlogPost {
  slug: string;
  publishedAt: string;
  tags: string[];
  repoUrl: string;
  coverImage: string;
  locales: Record<BlogLang, BlogLocaleContent>;
}

export const blogUiCopy: Record<
  BlogLang,
  {
    portfolioLink: string;
    headerBrand: string;
    githubLab: string;
    allPosts: string;
    sourceRepo: string;
    badge: string;
    indexTitle: string;
    indexSubtitle: string;
    readFullPost: string;
    viewLabRepo: string;
    notFoundTitle: string;
    notFoundBody: string;
    backToBlog: string;
    symptomLabel: string;
    rootCauseLabel: string;
    fixLabel: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  }
> = {
  en: {
    portfolioLink: "Portfolio",
    headerBrand: "Engineering Notes",
    githubLab: "GitHub Lab",
    allPosts: "All Posts",
    sourceRepo: "Source Repo",
    badge: "Field Notes & Postmortems",
    indexTitle: "AI Infrastructure & Serving Notes",
    indexSubtitle:
      "Constraint-first engineering logs, reproducible benchmarks, and real debugging postmortems from running LLMs, Edge AI, and serving stacks on modest hardware.",
    readFullPost: "Read Full Post",
    viewLabRepo: "View Lab Repository",
    notFoundTitle: "Article not found",
    notFoundBody: "The requested engineering note does not exist or was moved.",
    backToBlog: "Back to Blog",
    symptomLabel: "Symptom:",
    rootCauseLabel: "Root Cause:",
    fixLabel: "Fix:",
    ctaTitle: "Explore the full reproducible lab repository",
    ctaBody:
      "Includes Makefile automation, Prometheus templates, Grafana provisioning JSON, Mermaid & animated SVG diagrams, and benchmark scripts—sanitized with zero secrets.",
    ctaButton: "Open on GitHub",
  },
  vi: {
    portfolioLink: "Trang chủ",
    headerBrand: "Nhật ký Kỹ thuật",
    githubLab: "GitHub Lab",
    allPosts: "Tất cả bài viết",
    sourceRepo: "Mã nguồn Repo",
    badge: "Ghi chép Thực chiến & Postmortem",
    indexTitle: "AI Infrastructure & Serving Notes",
    indexSubtitle:
      "Nhật ký kỹ thuật theo hướng ràng buộc phần cứng, số liệu benchmark có thể tái hiện và phân tích nguyên nhân gốc khi triển khai LLM, Edge AI và hạ tầng serving trên phần cứng phổ thông.",
    readFullPost: "Đọc bài đầy đủ",
    viewLabRepo: "Xem Repo Lab",
    notFoundTitle: "Không tìm thấy bài viết",
    notFoundBody: "Bài viết kỹ thuật bạn tìm không tồn tại hoặc đã được di chuyển.",
    backToBlog: "Quay lại Tech Blog",
    symptomLabel: "Triệu chứng:",
    rootCauseLabel: "Nguyên nhân gốc:",
    fixLabel: "Cách xử lý:",
    ctaTitle: "Xem toàn bộ kho mã nguồn lab có thể tái dựng",
    ctaBody:
      "Bao gồm Makefile tự động hóa, template Prometheus, JSON Grafana provisioning, sơ đồ Mermaid / SVG động và script benchmark — đã làm sạch hoàn toàn thông tin nhạy cảm.",
    ctaButton: "Mở trên GitHub",
  },
};

export const blogPosts: BlogPost[] = [
  {
    slug: "triton-dynamic-batching-gtx-1050ti",
    publishedAt: "2026-12-24",
    tags: [
      "AI Infrastructure",
      "NVIDIA Triton",
      "ONNX Runtime",
      "Prometheus",
      "Grafana",
      "Tailscale",
    ],
    repoUrl: "https://github.com/tanhaien/ai-infra-lab",
    coverImage: "/images/blog/architecture-animated.svg",
    locales: {
      en: {
        title:
          "NVIDIA Triton Dynamic Batching on a 4GB GTX 1050 Ti (sm_61): Architecture, Postmortems, and Latency Trade-offs",
        subtitle:
          "Field notes from building an Infra-as-Code two-node AI serving & observability lab over Tailscale—without hiding the bugs or the queue-delay math.",
        readTime: "6 min read",
        summary:
          "Most serving tutorials end at HTTP 200. Running Triton 24.07-py3 on a constrained 4GB Pascal card forced off-node observability, declarative Grafana provisioning, deterministic ONNX IR-10 exports, and a hard look at queue wait versus compute latency.",
        keyMetrics: [
          {
            label: "Avg Batch Size",
            value: "5.33",
            detail: "16 concurrent requests executed in 3 GPU batches",
          },
          {
            label: "p50 / p95 Latency",
            value: "16.8 / 19.9 ms",
            detail: "Total burst wall time: 23.4 ms (max 20.6 ms)",
          },
          {
            label: "Queue vs Compute",
            value: "6.75 vs 0.10 ms",
            detail: "Queue wait dominates total latency under a 50 ms cap",
          },
          {
            label: "VRAM Ceiling",
            value: "4096 MiB",
            detail: "Pascal sm_61 (no Tensor Cores), off-node telemetry",
          },
        ],
        sections: [
          {
            id: "constraints",
            heading: "1. Constraints First: Why a 4GB Pascal Card Is a Good Teacher",
            paragraphs: [
              "Spinning up an inference stack on an A100 hides sloppy engineering. On a 4GB NVIDIA GeForce GTX 1050 Ti (Pascal sm_61, no Tensor Cores), every assumption shows up immediately: baseline CUDA memory pools matter, driver/runtime compatibility matters, and running monitoring stacks on the same host steals headroom from the serving process.",
              "Rather than clicking through dashboards or keeping ad-hoc shell history, this lab treats both machines as code: a dedicated Control/Monitoring Plane (Prometheus + Grafana Provisioning-as-Code) scraping a separate GPU Compute Node (gpu-exporter :9835 and Triton :8002) over a private Tailscale mesh.",
            ],
            callout: {
              title: "Mental Model",
              body: "Never bolt an aircraft's flight data recorder onto an engine that might catch fire. Keeping Prometheus and Grafana off the GPU node ensures you still capture the final VRAM spike and the up -> down transition if the GPU host hangs or OOMs.",
            },
            diagram: {
              src: "/images/blog/architecture-animated.svg",
              alt: "Animated architecture diagram showing plane separation between GPU compute node and observability stack over Tailscale",
              caption:
                "Two-node topology: GPU compute plane separated from Prometheus/Grafana over a 5s Tailscale scrape loop.",
            },
          },
          {
            id: "observability",
            heading: "2. Observability-as-Code & PromQL Contracts",
            paragraphs: [
              "Instead of configuring Grafana panels through the UI, the datasource (uid: prom-gpu-lab) and dashboard JSON are mounted read-only into the Grafana container. Secrets and private endpoints live in a gitignored .env, while prometheus.yml.template is rendered dynamically via a parameterized Makefile.",
              "Four real-time GPU panels sit alongside Triton internal serving metrics scraped from :8002/metrics. The most informative derived metric during load tests is the rolling average batch size:",
            ],
            code: {
              label: "PromQL — Rolling Avg Batch Size & Queue Wait (1m window)",
              language: "promql",
              code: `# Average batch size actually executed by the GPU
sum(rate(nv_inference_count{model="add_sub"}[1m]))
/
clamp_min(sum(rate(nv_inference_exec_count{model="add_sub"}[1m])), 1e-9)

# Average queue wait time per successful request (ms)
(
  sum(rate(nv_inference_queue_duration_us{model="add_sub"}[1m]))
  /
  clamp_min(sum(rate(nv_inference_request_success{model="add_sub"}[1m])), 1e-9)
) / 1000`,
            },
          },
          {
            id: "dynamic-batching",
            heading: "3. Dynamic Batching: Verified Numbers & the Latency Trade-off",
            paragraphs: [
              "For Stage 02B, the ONNX Runtime model (add_sub, identity 16x16 MatMul on KIND_GPU) was configured with max_batch_size: 8, preferred_batch_size: [4, 8], and max_queue_delay_microseconds: 50000 (50 ms—intentionally generous for lab visibility). Dynamic batching behaves like a shuttle bus waiting briefly at the curb to fill 4–8 seats per GPU run instead of dispatching single-passenger trips.",
              "Firing 16 concurrent HTTP requests across 16 Python worker threads collapsed GPU executions from 16 down to 3 batches. That efficiency gain came with a clear latency tax: average queue wait (6.75 ms) was 67x larger than per-request compute time (0.10 ms). For a tiny kernel, batching trades single-request latency for GPU dispatch efficiency; in production, max_queue_delay_microseconds must be anchored directly to your p95/p99 SLA budget.",
            ],
            diagram: {
              src: "/images/blog/dynamic-batching-animated.svg",
              alt: "Animated sequence diagram showing 16 concurrent client requests coalesced into 3 GPU execution batches inside Triton",
              caption:
                "Stage 02B live run: 16 concurrent requests assembled into 3 batches (avg_batch_size = 5.33).",
            },
            table: {
              headers: ["Metric", "Measured Value", "Source / Interpretation"],
              rows: [
                ["Concurrent Load", "16 requests / 16 workers", "POST /v2/models/add_sub/infer (shape [1, 16])"],
                ["Total Burst Wall Time", "23.4 ms", "Client ThreadPoolExecutor wall clock"],
                ["p50 / p95 / max Latency", "16.8 / 19.9 / 20.6 ms", "End-to-end HTTP round-trip"],
                ["delta_count / delta_exec", "16 / 3", "nv_inference_count / nv_inference_exec_count (:8002)"],
                ["Average Batch Size", "5.33", "Within preferred_batch_size [4, 8]"],
                ["Avg Queue / Compute", "6.75 ms / 0.10 ms", "Batching wait dominates lightweight graph compute"],
              ],
            },
          },
          {
            id: "postmortems",
            heading: "4. Real Incidents & Root-Cause Postmortems",
            paragraphs: [
              "The most transferable lessons in infrastructure work usually come from what broke between local tooling and container runtimes. Below are four incidents hit directly while bringing up Stages 01 and 02:",
            ],
            postmortems: [
              {
                id: "#01",
                title: "Grafana Loaded Cleanly but Displayed Zero Dashboards",
                symptom:
                  "All provisioning YAML/JSON files existed on disk, yet Grafana's /dashboards index stayed empty.",
                diagnostic: "docker inspect grafana --format '{{json .Mounts}}'  # []",
                rootCause:
                  "The initial docker-compose.yml omitted the bind-mount volume under the grafana service.",
                fix: "Mount ./grafana/provisioning:/etc/grafana/provisioning:ro and recreate the container with --force-recreate.",
              },
              {
                id: "#02",
                title: "Prometheus Target UP, All GPU Panels Showing 'No data'",
                symptom:
                  "Queries for nvidia_gpu_utilization and nvidia_gpu_memory_used_bytes returned empty vectors despite a healthy scrape target.",
                diagnostic:
                  "curl -s http://localhost:9090/api/v1/label/__name__/values | grep -iE 'memory_used|util|temp'",
                rootCause:
                  "utkuozdemir/nvidia_gpu_exporter exports metrics with the nvidia_smi_* prefix and 0..1 *_ratio units—not nvidia_gpu_*.",
                fix: "Switched PromQL to nvidia_smi_memory_used_bytes / 1024 / 1024 and nvidia_smi_utilization_gpu_ratio * 100.",
              },
              {
                id: "#03",
                title: "Triton 24.07 Rejected ONNX Model: IR Version 14 > Max 10",
                symptom:
                  "/v2/models/add_sub/ready returned HTTP 000; foreground logs showed UNAVAILABLE with 'Unsupported model IR version: 14, max supported IR version: 10'.",
                diagnostic:
                  "docker logs triton  # model.cc:179 Unsupported model IR version: 14",
                rootCause:
                  "Recent onnx pip releases emit ir_version=14 by default (distinct from opset_version=14), exceeding the ONNX Runtime ceiling bundled inside Triton 24.07-py3 (2.48.0).",
                fix: "Pinned model.ir_version = 10 before onnx.save() inside a deterministic generator script (export_add_sub.py) and kept binary *.onnx weights out of Git.",
              },
              {
                id: "#04",
                title: "Docker Name Conflict After Foreground Debugging",
                symptom:
                  "Re-running docker run --name triton failed with 'already in use' even though docker ps did not show it.",
                diagnostic: "docker ps -a --filter name=triton  # Exited (1)",
                rootCause:
                  "A stopped debug container launched without --rm stays in the Exited state and holds both its name and filesystem.",
                fix: "Always clear stale containers via docker rm -f triton inside the reproducible launch script (run-triton.sh).",
              },
            ],
          },
          {
            id: "guardrails",
            heading: "5. Hygiene & Reproducibility Guardrails",
            paragraphs: [
              "Before making the lab public, every hard-coded private IP, username, and Grafana password was stripped and rewritten into a clean orphan Git history scanned for zero leaks. Binary weights (*.onnx, *.engine, *.plan) stay gitignored and are reproduced via scripts.",
            ],
            bullets: [
              "Parameterized config: .env.example defines GPU_NODE_IP, GPU_NODE_USER, GPU_NODE_HOST, and GRAFANA_ADMIN_PASSWORD.",
              "One-command sync & verification: make deploy-monitoring, make sync-triton, make restart-triton, make check-targets, and make bench-triton.",
              "Next stage (02C): stress-test the 4096 MiB VRAM ceiling and capture thermal throttling behavior under sustained batch load on sm_61.",
            ],
          },
        ],
      },
      vi: {
        title:
          "NVIDIA Triton Dynamic Batching trên GTX 1050 Ti 4GB (sm_61): Kiến trúc, Postmortem và Đánh đổi Độ trễ",
        subtitle:
          "Ghi chép thực chiến khi dựng cụm AI serving & giám sát 2 node theo chuẩn Infra-as-Code qua Tailscale — giữ nguyên các lỗi thật và phép đo đánh đổi queue vs compute.",
        readTime: "6 phút đọc",
        summary:
          "Phần lớn bài hướng dẫn serving dừng lại ở HTTP 200. Khi chạy Triton 24.07-py3 trên một chiếc card Pascal 4GB hạn chế tài nguyên, mình buộc phải tách mặt phẳng giám sát sang máy khác, provision Grafana bằng code, ghim ONNX IR-10 và soi thẳng đánh đổi giữa thời gian chờ hàng đợi (queue wait) và thời gian tính toán (compute).",
        keyMetrics: [
          {
            label: "Avg Batch Size",
            value: "5.33",
            detail: "16 request đồng thời gom thành 3 lượt chạy GPU",
          },
          {
            label: "Độ trễ p50 / p95",
            value: "16.8 / 19.9 ms",
            detail: "Tổng thời gian burst: 23.4 ms (max 20.6 ms)",
          },
          {
            label: "Queue vs Compute",
            value: "6.75 vs 0.10 ms",
            detail: "Thời gian chờ gom batch chiếm ưu thế dưới trần 50 ms",
          },
          {
            label: "Trần VRAM",
            value: "4096 MiB",
            detail: "Pascal sm_61 (không có Tensor Cores), giám sát tách node",
          },
        ],
        sections: [
          {
            id: "constraints",
            heading: "1. Ràng buộc trước tiên: Vì sao card Pascal 4GB là bài test rất tốt",
            paragraphs: [
              "Chạy thử một stack inference trên A100 rất dễ che khuất những điểm cấu hình cẩu thả. Trên NVIDIA GeForce GTX 1050 Ti 4GB (kiến trúc Pascal sm_61, không có Tensor Cores), mọi giả định đều lộ ra ngay lập tức: CUDA memory pool nền chiếm bao nhiêu, phiên bản runtime có khớp không, và nếu đặt chung Prometheus/Grafana trên cùng máy GPU thì tài nguyên suy luận sẽ bị chia sẻ trực tiếp.",
              "Thay vì bấm tay trên UI hay giữ lệnh rời rạc trong shell history, toàn bộ lab được tổ chức bằng code: tách riêng Control/Monitoring Plane (Prometheus + Grafana Provisioning-as-Code) để scrape node GPU (gpu-exporter :9835 và Triton :8002) qua mạng riêng Tailscale.",
            ],
            callout: {
              title: "Tư duy kiến trúc",
              body: "Không ai gắn hộp đen máy bay ngay cạnh động cơ có nguy cơ cháy. Tách Prometheus và Grafana khỏi node GPU giúp bạn vẫn giữ nguyên đường VRAM tăng vọt và điểm chuyển trạng thái up -> down ngay cả khi máy GPU bị OOM hoặc treo.",
            },
            diagram: {
              src: "/images/blog/architecture-animated.svg",
              alt: "Sơ đồ kiến trúc động mô tả phân tách node GPU compute và cụm giám sát Prometheus/Grafana qua Tailscale",
              caption:
                "Kiến trúc 2 node: tách mặt phẳng tính toán GPU khỏi cụm Prometheus/Grafana với chu kỳ scrape 5s qua Tailscale.",
            },
          },
          {
            id: "observability",
            heading: "2. Giám sát bằng Code (Provisioning-as-Code) & Công thức PromQL",
            paragraphs: [
              "Toàn bộ datasource (uid: prom-gpu-lab) và file dashboard JSON của Grafana được mount ở chế độ chỉ đọc (:ro) vào container. Các IP riêng, username và mật khẩu đều nằm trong file .env (đã gitignore), còn prometheus.yml.template được render tự động qua Makefile khi triển khai.",
              "Bốn panel phần cứng GPU chạy song song với metrics nội bộ của Triton từ cổng :8002/metrics. Chỉ số đáng xem nhất khi bắn tải đồng thời là kích thước batch trung bình thực tế GPU đã xử lý:",
            ],
            code: {
              label: "PromQL — Avg Batch Size & Thời gian chờ hàng đợi (cửa sổ 1m)",
              language: "promql",
              code: `# Kích thước batch trung bình thực tế GPU xử lý
sum(rate(nv_inference_count{model="add_sub"}[1m]))
/
clamp_min(sum(rate(nv_inference_exec_count{model="add_sub"}[1m])), 1e-9)

# Thời gian chờ hàng đợi trung bình mỗi request thành công (ms)
(
  sum(rate(nv_inference_queue_duration_us{model="add_sub"}[1m]))
  /
  clamp_min(sum(rate(nv_inference_request_success{model="add_sub"}[1m])), 1e-9)
) / 1000`,
            },
          },
          {
            id: "dynamic-batching",
            heading: "3. Dynamic Batching: Số liệu đo thật & Bài toán đánh đổi Độ trễ",
            paragraphs: [
              "Ở Stage 02B, model ONNX Runtime (add_sub, phép nhân ma trận đơn vị 16x16 trên KIND_GPU) được cấu hình max_batch_size: 8, preferred_batch_size: [4, 8] và max_queue_delay_microseconds: 50000 (50 ms — cố tình để rộng cho dễ quan sát trong lab). Dynamic batching hoạt động giống xe buýt nán lại ở bến vài mili-giây để gom 4–8 khách đi chung 1 chuyến lên GPU thay vì chạy lẻ từng chuyến.",
              "Khi bắn 16 request HTTP đồng thời từ 16 worker Python, số lượt thực thi trên GPU giảm từ 16 xuống còn 3 batch (avg_batch_size = 5.33). Tuy nhiên, lợi ích gom batch đi kèm cái giá rõ ràng về độ trễ: thời gian chờ hàng đợi trung bình (6.75 ms) lớn gấp ~67 lần thời gian tính toán thực tế (0.10 ms). Với kernel nhẹ, dynamic batching là sự đánh đổi trực tiếp giữa latency đơn lẻ và hiệu suất GPU — khi lên production, max_queue_delay_microseconds bắt buộc phải neo chặt vào ngân sách SLA p95/p99.",
            ],
            diagram: {
              src: "/images/blog/dynamic-batching-animated.svg",
              alt: "Sơ đồ động mô phỏng 16 request đồng thời được Triton gom vào hàng đợi thành 3 lượt thực thi GPU",
              caption:
                "Kết quả đo Stage 02B: 16 request đồng thời gom thành 3 batch trên GTX 1050 Ti (avg_batch_size = 5.33).",
            },
            table: {
              headers: ["Chỉ số", "Giá trị đo được", "Nguồn / Diễn giải"],
              rows: [
                ["Tải đồng thời", "16 requests / 16 workers", "POST /v2/models/add_sub/infer (shape [1, 16])"],
                ["Tổng thời gian burst", "23.4 ms", "Thời gian hoàn tất toàn bộ ThreadPoolExecutor phía client"],
                ["Độ trễ p50 / p95 / max", "16.8 / 19.9 / 20.6 ms", "Độ trễ HTTP đầu-cuối (round-trip)"],
                ["delta_count / delta_exec", "16 / 3", "nv_inference_count / nv_inference_exec_count (:8002)"],
                ["Average Batch Size", "5.33", "Nằm đúng dải preferred_batch_size [4, 8]"],
                ["Avg Queue / Compute", "6.75 ms / 0.10 ms", "Thời gian chờ gom batch lớn hơn nhiều so với tính toán đồ thị nhẹ"],
              ],
            },
          },
          {
            id: "postmortems",
            heading: "4. Các sự cố thực chiến & Phân tích nguyên nhân gốc (Postmortem)",
            paragraphs: [
              "Phần giá trị nhất khi làm hạ tầng thường nằm ở những điểm gãy giữa công cụ local và container runtime. Dưới đây là 4 lỗi thật gặp phải khi dựng Stage 01 và 02:",
            ],
            postmortems: [
              {
                id: "#01",
                title: "Grafana lên bình thường nhưng trống hoàn toàn Dashboard",
                symptom:
                  "Đã tạo đủ file YAML/JSON provisioning trên máy host, nhưng mở Grafana /dashboards vẫn báo 0 dashboard.",
                diagnostic: "docker inspect grafana --format '{{json .Mounts}}'  # []",
                rootCause:
                  "File docker-compose.yml ban đầu thiếu mục volumes dưới service grafana nên container không thấy thư mục provisioning.",
                fix: "Gắn bind mount ./grafana/provisioning:/etc/grafana/provisioning:ro và chạy lại với --force-recreate.",
              },
              {
                id: "#02",
                title: "Prometheus báo Target UP nhưng mọi panel GPU đều 'No data'",
                symptom:
                  "Các query nvidia_gpu_utilization và nvidia_gpu_memory_used_bytes trả rỗng dù target :9835 đang xanh UP.",
                diagnostic:
                  "curl -s http://localhost:9090/api/v1/label/__name__/values | grep -iE 'memory_used|util|temp'",
                rootCause:
                  "utkuozdemir/nvidia_gpu_exporter xuất metric với tiền tố nvidia_smi_* và đơn vị tỷ lệ 0..1 (*_ratio), không phải nvidia_gpu_*.",
                fix: "Chuyển PromQL sang nvidia_smi_memory_used_bytes / 1024 / 1024 và nvidia_smi_utilization_gpu_ratio * 100.",
              },
              {
                id: "#03",
                title: "Triton 24.07 từ chối nạp ONNX: IR Version 14 > Max 10",
                symptom:
                  "/v2/models/add_sub/ready trả HTTP 000; log foreground báo UNAVAILABLE với lỗi 'Unsupported model IR version: 14, max supported IR version: 10'.",
                diagnostic:
                  "docker logs triton  # model.cc:179 Unsupported model IR version: 14",
                rootCause:
                  "Thư viện onnx bản mới cài qua pip mặc định sinh ir_version=14 (khác với opset_version=14), vượt trần IR 10 của ONNX Runtime trong Triton 24.07-py3 (2.48.0).",
                fix: "Ghim cứng model.ir_version = 10 trước khi gọi onnx.save() trong script export_add_sub.py và không commit file binary *.onnx vào Git.",
              },
              {
                id: "#04",
                title: "Lỗi trùng tên Container Docker sau khi chạy debug foreground",
                symptom:
                  "Chạy lại docker run --name triton báo 'already in use' dù docker ps không hiện container nào.",
                diagnostic: "docker ps -a --filter name=triton  # Exited (1)",
                rootCause:
                  "Container chạy debug trước đó (không gắn cờ --rm) vẫn nằm ở trạng thái Exited và giữ nguyên tên cùng filesystem.",
                fix: "Luôn dọn container cũ bằng docker rm -f triton trong script chạy chuẩn (run-triton.sh).",
              },
            ],
          },
          {
            id: "guardrails",
            heading: "5. Kỷ luật Bảo mật & Khả năng tái dựng",
            paragraphs: [
              "Trước khi chuyển repo sang Public, toàn bộ IP Tailscale thật, username và mật khẩu Grafana đã được tách ra khỏi cấu hình và dựng lại lịch sử Git sạch (quét 0 dòng leak). Mọi file trọng số nhị phân (*.onnx, *.engine, *.plan) đều nằm trong .gitignore và được sinh lại bằng script.",
            ],
            bullets: [
              "Tham số hóa qua .env.example: tách riêng GPU_NODE_IP, GPU_NODE_USER, GPU_NODE_HOST và GRAFANA_ADMIN_PASSWORD.",
              "Vận hành 1 lệnh bằng Makefile: make deploy-monitoring, make sync-triton, make restart-triton, make check-targets và make bench-triton.",
              "Chặng kế tiếp (Stage 02C): stress test trần VRAM 4096 MiB và quan sát hành vi thermal throttling dưới tải batch kéo dài trên sm_61.",
            ],
          },
        ],
      },
    },
  },
];
