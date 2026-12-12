/**
 * Résumé content for the downloadable PDFs. One pool of facts, then per-role selections
 * (see ROLE_RESUMES) that choose, order and emphasise them. Nothing here is role-invented:
 * every bullet is an accurate statement that a role resume may pick or leave out.
 * Regenerate the PDFs with: node --experimental-strip-types scripts/generate-resumes.mjs
 */
import type { RoleId } from "./resumes";

export const person = {
  name: "Muzammil Nawaz Khan",
  email: "mnk.7muzammil86@gmail.com",
  phone: "+92 304 6395539",
  location: "Islamabad, Pakistan",
  linkedin: "linkedin.com/in/mnk539",
  github: "github.com/muzammil5539",
  portfolio: "muzammil-nawaz-khan.vercel.app",
};

export interface Job {
  title: string;
  company: string;
  dates: string;
  place: string;
}

export const jobs = {
  sme: { title: "Data Trainer", company: "SME Solutions, Inc. (via Deel)", dates: "Aug 2026 – Present", place: "Remote, independent contractor" },
  carecloud: { title: "Junior AI Engineer", company: "CareCloud (MTBC)", dates: "Jul 2025 – Aug 2026", place: "Islamabad, Pakistan" },
  suidhaga: { title: "Software / AI Engineer", company: "Suidhaga", dates: "Mar 2022 – Nov 2025", place: "Remote, part-time alongside studies" },
  freelance: { title: "Freelance AI Engineer", company: "Independent", dates: "Sep 2022 – Present", place: "Remote" },
  risetech: { title: "AI/ML Research Intern", company: "Risetech", dates: "Jul 2024 – Aug 2024", place: "Rawalpindi / Islamabad, Pakistan" },
} satisfies Record<string, Job>;

export type JobId = keyof typeof jobs;

/**
 * Bullet pool, keyed so each role resume can pick and order them.
 * Written in the XYZ form: accomplished X, measured by Y, by doing Z. Only figures from his own
 * records appear; bullets without a figure lead with the outcome instead of inventing one.
 */
export const bullets = {
  // SME Solutions
  sme_prompts:
    "Improved the quality of AI model training data by writing and reviewing detailed prompts and reference responses across varied technical and general topics, following strict rubrics.",
  sme_rank:
    "Raised LLM response accuracy across contexts by ranking and grading model outputs for factuality, reasoning and instruction following, producing preference data for model training.",
  sme_bias:
    "Reduced model inaccuracies and bias by testing LLM responses against target-domain requirements and documenting each failure for retraining.",
  // CareCloud
  cc_class:
    "Achieved 95% parent-model accuracy and 92%+ category-level accuracy across 42,900+ healthcare claims by building a production classification system (CatBoost, XGBoost, AutoGluon) with daily feedback-loop retraining and multi-month accuracy and stability monitoring.",
  cc_ftpr:
    "Reduced the claim denial rate from 3.2% to 2.4% and resubmission wait from 2 weeks to 3 days by building a Python denial-prediction and resubmission automation system with a rule-based First-Time Pass Rate (FTPR) module comparing rejected and paid claims by provider, payer, CPT and ICD code.",
  cc_n8n:
    "Cut LLM inference costs by 35% by adding prompt caching to an n8n workflow that serves as a Model Context Protocol (MCP) server for conversation state, backend prompts and call routing, exposing internal APIs as tool calls.",
  cc_voice:
    "Reduced front-desk call handling time by 40% by developing a real-time voice AI agent on LiveKit (WebRTC) with OpenAI models, ElevenLabs TTS, Silero VAD for low-latency interruption handling, LangGraph multi-state orchestration, and Twilio SIP trunking with transfer to human staff.",
  cc_val:
    "Gave reviewers a root cause and corrective action for every flagged claim by layering rule-based checks with an LLM validation agent that generates root-cause analysis and recommendations.",
  cc_pipe:
    "Automated HR attendance analytics by engineering Python ETL pipelines that extract, clean and load Hikvision NVR logs into a database, and built an internal FastAPI EDI Viewer for inspecting raw healthcare claim data.",
  cc_pipe_short:
    "Automated HR attendance analytics with Python ETL pipelines (Hikvision NVR logs to a database) and built an internal FastAPI EDI Viewer for raw healthcare claim data.",
  // Suidhaga
  su_stack:
    "Shipped e-commerce web features end to end over 3+ years by progressing from frontend UI to Django backend development to owning full-stack features from design to deployment.",
  su_ds:
    "Gave the business forward-looking product price estimates by building ARIMA-family time-series forecasting models, after applying data analysis to its business data.",
  // Freelance
  fl_all:
    "Delivered AI projects for clients from model training through to working applied AI applications, owning scoping, development and handover.",
  // Risetech
  rt_seg:
    "Segmented brain tumor sub-regions from multi-modal MRI (T1-CE, T2, FLAIR) on the BraTS20 dataset by building 3D deep learning segmentation pipelines in PyTorch.",
  rt_bench:
    "Reached 85%+ Dice on BraTS20 by benchmarking 3D U-Net against SegFormer3D, selecting SegFormer3D, adding GradCAM explainability and serving the model through FastAPI.",
  rt_award:
    "Won 1st Place at COMPPEC 2025 and a Departmental Silver Medal by developing the research into the Neurofusion final year project.",
} as const;

export type BulletId = keyof typeof bullets;

export interface ProjectEntry {
  title: string;
  stack: string;
  text: string;
  links?: { label: string; url: string }[];
}

export const projects = {
  vak: {
    title: "Verifiable Agent Kernel (VAK)",
    stack: "Rust, Python, Cedar/ABAC, WASM, MCP",
    text: "Rust library that checks every tool call an LLM agent proposes against default-deny policy (Cedar or YAML ABAC), writes the decision to an RFC 9162 Merkle audit log before the call runs, and returns an Ed25519-signed receipt anyone can verify. Signed WASM skills run in a Wasmtime sandbox. Released 0.4.0 on crates.io (vak, vak-cli) and PyPI, with an MCP server and examples for LangGraph, the OpenAI Agents SDK and the Claude Agent SDK.",
    links: [
      { label: "GitHub", url: "github.com/muzammil5539/Verifiable-Agent-Kernel-VAK-" },
      { label: "crates.io", url: "crates.io/crates/vak" },
      { label: "PyPI", url: "pypi.org/project/verifiable-agent-kernel" },
      { label: "Docs", url: "vak-docs-muzammil-ff21.vercel.app" },
    ],
  },
  acc: {
    title: "Agent Control Centre",
    stack: "Rust, egui, Claude Code hooks, webhooks",
    text: "Native desktop app for Linux and Windows that puts every AI coding agent on a machine in one always-on-top window. Agents request approval and wait, with the exact command, a risk level and an expiry that never auto-approves; answers are bound to one request and cannot be replayed. Pause, resume and stop agents, track per-session token cost, and get alerts when two agents edit the same file. Tagged releases through v0.3.0.",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/agent-control-centre" }],
  },
  vakSkills: {
    title: "VAK Agent Skills",
    stack: "Claude Code skills, Cedar, YAML ABAC",
    text: "Five instruction-only agent skills for writing and reviewing default-deny agent policies, threat-modelling an agent's tools, verifying Merkle audit logs and hardening fail-closed hooks for Claude Code, Cursor, Codex, Gemini and Copilot.",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/vak-agent-skills" }],
  },
  defect: {
    title: "Steel Surface Defect Detection",
    stack: "PyTorch, ResNet-18, ONNX, FastAPI, Docker, S3",
    text: "Reached 100% accuracy on a 360-image held-out NEU-DET test set by fine-tuning ResNet-18 with macro-F1 early stopping. Exports to ONNX behind a parity gate, publishes a self-describing model with a sha256 to an S3-compatible bucket, and serves it from a FastAPI container that refuses to start on a model it cannot verify.",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/defect-detection-system" }],
  },
  truckRouting: {
    title: "Weather-Aware Truck Routing",
    stack: "Django, DRF, React, TypeScript, Leaflet, OSRM, Open-Meteo",
    text: "Recommends the safest of three road routes by scoring the forecast weather a truck meets at each checkpoint for its departure time and load. Backup providers for routing, geocoding and forecasts keep it running when one fails; covered by 148 passing tests (88 backend, 60 frontend).",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/weather-aware-truck-routing" }],
  },
  jobBoard: {
    title: "Job Board Search",
    stack: "Python, public JSON APIs, Claude Code skill",
    text: "Searches Lever, Ashby, Greenhouse, WorkingNomads and RemoteOK in one filterable page, resolves a company to its job board and scores a resume against a job description; 54 offline tests.",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/job-board-search" }],
  },
  ragEngine: {
    title: "RAG Custom Engine",
    stack: "Pure Python, GPT-4o-mini",
    text: "From-scratch hybrid retrieval with a custom HNSW store, Okapi BM25 and Reciprocal Rank Fusion, plus a 3-stage Self-RAG gate (retrieval decision, relevance grading, hallucination check) and contextual compression. About 20% precision gain over dense-vector baselines.",
  },
  agent: {
    title: "Conversational AI Agent (ReAct)",
    stack: "LangGraph, FastAPI, Next.js, OpenAI",
    text: "Six tools (Calculator, Weather, DateTime, Web Search, Code Interpreter, RAG Search), visible reasoning traces, WebSocket streaming and a SQLite checkpointer for memory.",
  },
  summarizer: {
    title: "Document Summarizer",
    stack: "FastAPI, Next.js 14, LangChain, ChromaDB",
    text: "Automatic strategy router (Stuff, Map-Reduce, Refine, Recursive), SSE token streaming and async pipelines. About 50% lower latency and 99% factual consistency.",
  },
  ragChroma: {
    title: "RAG LangChain Chroma",
    stack: "LangChain, ChromaDB, FastAPI",
    text: "Hybrid RAG application with dual-layer memory: in-chat session memory and cross-chat LLM-summarized memory.",
  },
  eld: {
    title: "ELD Trip Planner",
    stack: "Django, DRF, React/Vite, Leaflet, Nominatim, OSRM",
    text: "Plans truck trips against FMCSA hours-of-service rules and draws daily ELD log sheets.",
    links: [
      { label: "GitHub", url: "github.com/muzammil5539/eld-trip-planner" },
      { label: "Live", url: "eld-trip-planner-sepia.vercel.app" },
    ],
  },
  fuel: {
    title: "Fuel Route Optimizer",
    stack: "Django, OSRM",
    text: "Geocoded about 8,150 fuel stations, OSRM routing, an 8-mile corridor filter and a Dijkstra cheapest-fuel plan with a 500-mile range; regression-tested.",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/django_application" }],
  },
  freight: {
    title: "Freight Rates Predictor",
    stack: "Python, scikit-learn",
    text: "End-to-end ML pipeline on spatial, load, market-index and temporal features.",
    links: [{ label: "GitHub", url: "github.com/muzammil5539/Machine-Learning-Engineer-Assessment-Ena-Spotter" }],
  },
  cvSuite: {
    title: "Computer Vision Suite",
    stack: "Python, OpenCV",
    text: "Retinal vessel segmentation (multi-level thresholding, morphology), skin lesion segmentation (connected component labeling, IoU), optical Braille recognition (contour analysis), license plate localization (edge detection), optic disc localisation.",
  },
  neurofusion: {
    title: "Neurofusion: 3D Brain Tumor Segmentation",
    stack: "PyTorch, SegFormer3D, 3D U-Net, GradCAM, FastAPI",
    text: "Final year project on multi-modal MRI (T1-CE, T2, FLAIR) from the BraTS20 dataset. SegFormer3D selected over 3D U-Net at 85%+ Dice, with GradCAM explainability. 1st Place at COMPPEC 2025 and a Departmental Silver Medal.",
  },
  luggage: {
    title: "Luggage Threat Detection",
    stack: "Python, ANN, OpenCV",
    text: "ANN architecture for image classification of potential threats in luggage images.",
  },
  qadri: {
    title: "Qadri Traders",
    stack: "E-commerce website",
    text: "Online storefront built and deployed on Vercel.",
    links: [{ label: "Live", url: "qadri-traders.vercel.app" }],
  },
} satisfies Record<string, ProjectEntry>;

export type ProjectId = keyof typeof projects;

export const education = [
  {
    title: "Bachelor of Computer Engineering",
    school: "National University of Sciences and Technology (NUST)",
    dates: "Nov 2021 – Jul 2025",
    place: "Islamabad, Pakistan",
    detail: "CGPA 3.25. Final year project: Neurofusion, 3D brain tumor segmentation (SegFormer3D, BraTS20, 85%+ Dice); 1st Place COMPPEC 2025, Departmental Silver Medal.",
  },
  {
    title: "F.Sc. Pre-Engineering",
    school: "Ghazali Premier College",
    dates: "Jun 2018 – Aug 2020",
    place: "Lahore, Pakistan",
    detail: "",
  },
];

export const certifications = [
  "IBM AI Engineering Professional Certificate",
  "IBM Generative AI Engineering Professional Certificate",
  "IBM RAG and Agentic AI Professional Certificate",
  "IBM Deep Learning with PyTorch, Keras and TensorFlow Professional Certificate",
  "Generative AI Engineering with LLMs Specialization (IBM)",
  "Large Language Model Operations (LLMOps) Specialization, Duke University",
  "Building GenAI Applications and Agents Specialization, Coursera",
  "RAG for Generative AI Applications",
  "Modern Data Strategy for Enterprise Generative AI, Fractal",
  "Informed Clinical Decision Making using Deep Learning, University of Glasgow",
  "Complete Modern C++ (C++11/14/17), Packt",
];

export const honors = ["1st Place, COMPPEC 2025", "Departmental Silver Medal"];

export interface SkillGroup {
  label: string;
  items: string;
}

export interface RoleResume {
  headline: string;
  summary: string;
  skills: SkillGroup[];
  experience: { job: JobId; bullets: BulletId[] }[];
  projects: ProjectId[];
  certifications: number[]; // indexes into `certifications`, in display order
}

const aiSkills: Record<string, SkillGroup> = {
  genai: { label: "Generative AI & Agents", items: "LLMs, AI agents, agentic workflows, tool calling, OpenAI API, Anthropic API, prompt engineering, prompt caching, structured outputs, RAG, LLM-as-judge evaluation, LangChain, LangGraph, CrewAI, AutoGen, Model Context Protocol (MCP), n8n, ChromaDB, FAISS, HNSW, BM25, Reciprocal Rank Fusion" },
  agentInfra: { label: "Agent Infrastructure & Safety", items: "Rust, Model Context Protocol (MCP), policy-as-code (Cedar, YAML ABAC), default-deny authorization, Merkle audit logs (RFC 9162), Ed25519 signatures, WebAssembly sandboxing (Wasmtime), Python bindings (PyO3, maturin), fuzz testing, Claude Code hooks and skills" },
  ml: { label: "Machine Learning", items: "Python, PyTorch, TensorFlow, Keras, scikit-learn, CatBoost, XGBoost, AutoGluon, Hugging Face Transformers, ONNX, model evaluation, feedback-loop retraining, model monitoring, Pandas, NumPy" },
  voice: { label: "Voice & Real-Time", items: "LiveKit, WebRTC, ElevenLabs, Silero VAD, STT/TTS, Twilio, SIP trunking, WebSockets, SSE" },
  cv: { label: "Computer Vision", items: "OpenCV, image classification, ResNet, U-Net / 3D U-Net, SegFormer / SegFormer3D, YOLO, GradCAM, medical image segmentation, ONNX" },
  backend: { label: "Backend & Infrastructure", items: "Python, Rust, FastAPI, Django / DRF, REST APIs, WebSockets, SSE, ETL pipelines, SQL, Docker, Kubernetes, S3-compatible storage, CI/CD, Git/GitHub, unit and integration testing" },
  web: { label: "Frontend & Web", items: "Next.js, React, TypeScript, Vite, Leaflet, egui (Rust desktop UI)" },
  langs: { label: "Languages", items: "Python, Rust, SQL, C++, JavaScript/TypeScript" },
  domain: { label: "Domain", items: "Healthcare IT (claims, CPT/ICD coding, EDI), medical imaging, AI training data" },
};

export const roleResumes: Record<RoleId, RoleResume> = {
  "ai-engineer": {
    headline: "AI Engineer",
    summary:
      "AI Engineer with 1+ year of production experience building LLM, RAG, agent and voice AI systems in Python, and author of an open-source Rust agent-safety library released on crates.io and PyPI. Delivered healthcare claims classification at 95% accuracy across 42,900+ cases, reduced a claim denial rate from 3.2% to 2.4%, cut LLM inference costs 35% with prompt caching and reduced front-desk handling time 40% with a real-time voice agent. Skilled in Python, PyTorch, LangChain, LangGraph, MCP, FastAPI and Docker. Open to remote work and relocation.",
    skills: [aiSkills.genai!, aiSkills.ml!, aiSkills.voice!, aiSkills.agentInfra!, aiSkills.backend!, aiSkills.domain!],
    experience: [
      { job: "sme", bullets: ["sme_prompts", "sme_rank", "sme_bias"] },
      { job: "carecloud", bullets: ["cc_class", "cc_ftpr", "cc_n8n", "cc_voice", "cc_val", "cc_pipe_short"] },
      { job: "suidhaga", bullets: ["su_stack", "su_ds"] },
      { job: "freelance", bullets: ["fl_all"] },
      { job: "risetech", bullets: ["rt_bench", "rt_award"] },
    ],
    projects: ["vak", "acc", "ragEngine", "agent", "summarizer"],
    certifications: [0, 1, 2, 3, 4, 5, 6, 7],
  },
  "llm-agent-engineer": {
    headline: "LLM & Agent Engineer",
    summary:
      "LLM and agent engineer who builds the infrastructure that makes AI agents safe to run. Author of Verifiable Agent Kernel (VAK), a Rust library released on crates.io and PyPI that checks every agent tool call against default-deny policy and returns signed, verifiable receipts, and of Agent Control Centre, a desktop app for approving and controlling AI coding agents. In production at CareCloud, cut LLM inference costs 35% with an MCP-based workflow and built an LLM validation agent for claim review. Skilled in LangGraph, MCP, OpenAI and Anthropic APIs, RAG, Rust and Python. Open to remote work and relocation.",
    skills: [aiSkills.genai!, aiSkills.agentInfra!, aiSkills.voice!, aiSkills.backend!, aiSkills.ml!, aiSkills.langs!],
    experience: [
      { job: "carecloud", bullets: ["cc_n8n", "cc_val", "cc_voice", "cc_class", "cc_ftpr"] },
      { job: "sme", bullets: ["sme_rank", "sme_bias", "sme_prompts"] },
      { job: "suidhaga", bullets: ["su_stack"] },
      { job: "freelance", bullets: ["fl_all"] },
      { job: "risetech", bullets: ["rt_bench"] },
    ],
    projects: ["vak", "acc", "vakSkills", "agent", "ragEngine"],
    certifications: [2, 1, 4, 6, 5, 7, 0],
  },
  "ml-engineer": {
    headline: "Machine Learning Engineer",
    summary:
      "Machine Learning Engineer with 1+ year of production experience shipping classification and prediction systems in Python. Built a claims-classification system (CatBoost, XGBoost, AutoGluon) at 95% accuracy across 42,900+ cases with daily feedback-loop retraining, and a denial-prediction system that reduced the denial rate from 3.2% to 2.4%. Ships models as verified ONNX artifacts behind FastAPI in Docker, and benchmarked 3D U-Net against SegFormer3D for MRI segmentation (85%+ Dice). Open to remote work and relocation.",
    skills: [aiSkills.ml!, aiSkills.cv!, aiSkills.genai!, aiSkills.backend!, aiSkills.langs!, aiSkills.domain!],
    experience: [
      { job: "carecloud", bullets: ["cc_class", "cc_ftpr", "cc_n8n", "cc_pipe", "cc_val"] },
      { job: "risetech", bullets: ["rt_seg", "rt_bench", "rt_award"] },
      { job: "suidhaga", bullets: ["su_ds", "su_stack"] },
      { job: "freelance", bullets: ["fl_all"] },
      { job: "sme", bullets: ["sme_rank", "sme_bias"] },
    ],
    projects: ["defect", "freight", "vak", "ragEngine", "cvSuite"],
    certifications: [0, 3, 4, 5, 1, 2],
  },
  "backend-engineer": {
    headline: "Backend Engineer (Python & Rust)",
    summary:
      "Backend engineer working in Python and Rust, with 3+ years of full-stack web development and 1+ year building production AI services. Built FastAPI services, ETL pipelines and an internal EDI viewer at CareCloud, a Rust policy-enforcement library released on crates.io and PyPI with Python bindings, and Django/DRF services including a weather-aware routing API covered by 148 tests. Comfortable taking features from design to deployment with Docker and CI/CD. Open to remote work and relocation.",
    skills: [aiSkills.backend!, aiSkills.langs!, aiSkills.agentInfra!, aiSkills.web!, aiSkills.genai!, aiSkills.domain!],
    experience: [
      { job: "carecloud", bullets: ["cc_pipe", "cc_n8n", "cc_ftpr", "cc_voice", "cc_class"] },
      { job: "suidhaga", bullets: ["su_stack", "su_ds"] },
      { job: "freelance", bullets: ["fl_all"] },
      { job: "risetech", bullets: ["rt_bench"] },
    ],
    projects: ["vak", "truckRouting", "eld", "fuel", "jobBoard"],
    certifications: [0, 1, 5, 10],
  },
  "computer-vision-engineer": {
    headline: "Computer Vision Engineer",
    summary:
      "Computer vision and medical imaging engineer who benchmarked 3D U-Net against SegFormer3D for multi-modal MRI brain tumor segmentation on BraTS20 (85%+ Dice), added GradCAM explainability and served the model with FastAPI; the work won 1st Place at COMPPEC 2025 and a Departmental Silver Medal. Also built a ResNet-18 steel defect classifier shipped as a verified ONNX model (100% on a 360-image held-out test set), and has 1+ year of production ML experience in Python (PyTorch, TensorFlow, OpenCV). Open to remote work and relocation.",
    skills: [aiSkills.cv!, aiSkills.ml!, aiSkills.backend!, aiSkills.genai!, aiSkills.langs!, aiSkills.domain!],
    experience: [
      { job: "risetech", bullets: ["rt_seg", "rt_bench", "rt_award"] },
      { job: "carecloud", bullets: ["cc_class", "cc_pipe", "cc_ftpr"] },
      { job: "suidhaga", bullets: ["su_ds"] },
      { job: "freelance", bullets: ["fl_all"] },
    ],
    projects: ["neurofusion", "defect", "cvSuite", "luggage"],
    certifications: [3, 9, 0, 4, 5],
  },
};
