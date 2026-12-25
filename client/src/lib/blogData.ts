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

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  repoUrl: string;
  coverImage: string;
  summary: string;
  keyMetrics: BlogMetricCard[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "triton-dynamic-batching-gtx-1050ti",
    title:
      "NVIDIA Triton Dynamic Batching on a 4GB GTX 1050 Ti (sm_61): Architecture, Postmortems, and Latency Trade-offs",
    subtitle:
      "Field notes from building an Infra-as-Code two-node AI serving & observability lab over Tailscale—without hiding the bugs or the queue-delay math.",
    publishedAt: "2026-12-24",
    readTime: "6 min read",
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
];
