export type ProjectCategory = "ml" | "genai" | "vision" | "backend";
export type ProjectSize = "lg" | "md" | "sm";

/**
 * Adding a project = adding one entry below. The slug (id) becomes /projects/<id>,
 * `size` sets its tile in the bento grid, and `category` picks its theme-aware colour.
 * Run `node scripts/generate-workflows.mjs` after adding a workflow in that script.
 */
export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  size: ProjectSize;
  /** One-line headline result shown on the card. */
  outcome: string;
  description: string;
  problem: string;
  approach: string[];
  results: string[];
  stack: string[];
  tags: string[];
  image: string;
  images?: string[];
  workflow: string;
  video?: string;
  github?: string;
  live?: string;
  /** Extra named links, for a project with more than one site. */
  links?: { label: string; href: string }[];
}

export const categories: Record<ProjectCategory, { label: string; text: string; dot: string; tint: string }> = {
  ml: { label: "Machine learning", text: "text-cat-ml", dot: "bg-cat-ml", tint: "bg-[color-mix(in_srgb,var(--cat-ml)_14%,transparent)]" },
  genai: { label: "GenAI & agents", text: "text-cat-genai", dot: "bg-cat-genai", tint: "bg-[color-mix(in_srgb,var(--cat-genai)_14%,transparent)]" },
  vision: { label: "Computer vision", text: "text-cat-vision", dot: "bg-cat-vision", tint: "bg-[color-mix(in_srgb,var(--cat-vision)_14%,transparent)]" },
  backend: { label: "Backend & data", text: "text-cat-backend", dot: "bg-cat-backend", tint: "bg-[color-mix(in_srgb,var(--cat-backend)_14%,transparent)]" },
};

export const projects: Project[] = [
  {
    id: "verifiable-agent-kernel",
    title: "Verifiable Agent Kernel (VAK)",
    category: "genai",
    size: "lg",
    outcome: "v0.5.0 on crates.io and PyPI · signed receipts",
    description:
      "Rust library that sits between an LLM agent and its tools. Every tool call the agent proposes is checked against default-deny policy (Cedar or YAML ABAC), written to a tamper-evident Merkle audit log before it runs, and returned with an Ed25519-signed receipt that anyone can verify with the public key alone. It ships as a Rust crate, the vak command line tool with an MCP server, and a Python SDK. The current release, 0.5.0, is a security release.",
    problem:
      "LLM agents act through tools with real side effects, and afterwards there is rarely proof of what was allowed, what actually ran, or whether the log was edited. Teams need every call checked before it runs and a record a third party can verify.",
    approach: [
      "One request path, Kernel::execute: admit, budget, decide, guard, record, execute, record outcome",
      "Default-deny policy in Cedar (with SymCC property proofs) or YAML ABAC, where a forbid beats any permit",
      "The decision is written to the audit log first; if that write fails, the tool does not run",
      "Untrusted tools run as Ed25519-signed WASM skills in a Wasmtime sandbox with fuel and epoch limits",
      "RFC 9162 Merkle audit log with signed tree heads, stored in memory, JSONL or SQLite",
    ],
    results: [
      "0.5.0 published: vak and vak-cli on crates.io, verifiable-agent-kernel on PyPI, binaries for Linux, macOS and Windows",
      "0.5.0 makes the framework adapters and Python helpers deny by default, reads policy files strictly and allows one writer per audit log",
      "New in 0.5.0: quorum approval for high-risk tools, a signed skill registry, and information-flow labels in the Python SDK",
      "Adds about 30 µs to an allowed call with the log in memory, about 0.5 ms when flushed to disk",
      "Examples for LangGraph, the OpenAI Agents SDK and the Claude Agent SDK; fuzz targets run nightly",
      "Documentation site built with mdBook",
    ],
    stack: ["Rust", "Python", "Cedar", "WASM / Wasmtime", "Ed25519", "MCP"],
    tags: ["Rust", "Python", "Cedar", "WASM", "Merkle audit log", "MCP"],
    image: "/projects/workflows/verifiable-agent-kernel.svg",
    workflow: "/projects/workflows/verifiable-agent-kernel.svg",
    github: "https://github.com/muzammil5539/Verifiable-Agent-Kernel-VAK-",
    live: "https://vak-docs-muzammil-ff21.vercel.app",
  },
  {
    id: "agent-control-centre",
    title: "Agent Control Centre",
    category: "genai",
    size: "lg",
    outcome: "Approve, pause and stop every AI agent from one window",
    description:
      "Native desktop app in Rust and egui that keeps every AI agent on a machine in one small always-on-top window. Agents ask it for permission and wait for an answer, shown with the exact command, a risk level and an expiry that never auto-approves. Launch, pause, resume and stop agents, see what each one costs, and get native notifications. Runs on Linux and Windows. The app is free, and a one-time Pro licence adds more controls.",
    problem:
      "Running several coding agents at once means approvals and failures get missed across scattered terminals, and there is no single place to see what each agent is doing or what it costs.",
    approach: [
      "Agents report over a local protocol and ask for approval with acc ask; Claude Code connects through hooks",
      "Each answer is bound to one request, cannot be replayed, and an unanswered request expires instead of being approved",
      "Pause and resume with real SIGSTOP/SIGCONT on the whole process group on Linux; Stop on Windows",
      "Per-agent history, workspaces with git status, and an alert when two agents change the same file",
      "Pro: protected files, deny-rule packs, budget caps that hold an agent, diffs in approvals, phone approvals over Telegram, undo points, and webhooks to Slack, Discord or ntfy",
    ],
    results: [
      "0.4.0 released with a new five-section layout, a step-by-step user guide and the Pro features, as a .deb and archives for Linux and Windows",
      "Token use and API-equivalent cost per Claude Code session, read from its transcript",
      "Licence keys are checked offline, so nothing phones home",
    ],
    stack: ["Rust", "egui", "System tray", "Claude Code hooks", "Webhooks"],
    tags: ["Rust", "egui", "Desktop app", "AI agents", "Claude Code"],
    image: "/projects/agent-control-centre/approval.png",
    images: [
      "/projects/agent-control-centre/approval.png",
      "/projects/agent-control-centre/board.png",
      "/projects/agent-control-centre/history.png",
      "/projects/agent-control-centre/wide.png",
    ],
    workflow: "/projects/workflows/agent-control-centre.svg",
    github: "https://github.com/muzammil5539/agent-control-centre",
    live: "https://muzammil5539.github.io/",
  },
  {
    id: "claims-classification",
    title: "Healthcare Claims Classification",
    category: "ml",
    size: "lg",
    outcome: "95% accuracy · 42,900+ claims",
    description:
      "Production classification system (CatBoost, XGBoost, AutoGluon) at 95% accuracy across 42,900+ claims with daily feedback-loop retraining, paired with a denial-prediction and First-Time Pass Rate module that cut the denial rate from 3.2% to 2.4%.",
    problem:
      "Healthcare claims arrive in volume and denials are slow and costly. Claims had to be sorted into categories automatically, and denials predicted before resubmission.",
    approach: [
      "CatBoost, XGBoost and AutoGluon models for parent and category classification",
      "Daily feedback-loop retraining from staff corrections",
      "Rule-based First-Time Pass Rate module comparing rejected against corrected or paid claims by provider, payer, CPT and ICD code",
      "Validation agent that layers rule-based checks with generated root-cause analysis and corrective actions for each flagged case",
    ],
    results: [
      "95% parent-model accuracy and 92%+ category-level accuracy across 42,900+ cases",
      "Claim denial rate cut from 3.2% to 2.4%",
      "Resubmission wait cut from 2 weeks to 3 days",
    ],
    stack: ["Python", "CatBoost", "XGBoost", "AutoGluon", "FastAPI"],
    tags: ["CatBoost", "XGBoost", "AutoGluon", "Python", "Healthcare"],
    image: "/projects/workflows/claims-classification.svg",
    workflow: "/projects/workflows/claims-classification.svg",
  },
  {
    id: "eld-trip-planner",
    title: "ELD Trip Planner",
    category: "backend",
    size: "md",
    outcome: "Daily ELD log sheets from a planned trip",
    description:
      "Plans truck trips against FMCSA hours-of-service rules and draws daily ELD log sheets, with route planning on Leaflet, Nominatim and OSRM.",
    problem:
      "Truck drivers must plan trips around FMCSA hours-of-service limits and keep daily electronic logging device (ELD) log sheets.",
    approach: [
      "Geocode stops with Nominatim and route with OSRM",
      "Apply FMCSA hours-of-service rules along the route",
      "Draw the daily ELD log sheets",
      "Django/DRF API with a React (Vite) and Leaflet frontend",
    ],
    results: [
      "Live demo deployed on Vercel",
      "Generates daily ELD log sheets for a planned trip",
    ],
    stack: ["Django", "DRF", "React", "Vite", "Leaflet", "Nominatim", "OSRM"],
    tags: ["Django", "DRF", "React", "Vite", "Leaflet", "OSRM"],
    image: "/projects/workflows/eld-trip-planner.svg",
    workflow: "/projects/workflows/eld-trip-planner.svg",
    github: "https://github.com/muzammil5539/eld-trip-planner",
    live: "https://eld-trip-planner-sepia.vercel.app/",
  },
  {
    id: "document-summarizer",
    title: "Document Summarizer",
    category: "genai",
    size: "md",
    outcome: "~50% lower latency · 99% factual consistency",
    description:
      "Production-grade, multi-strategy document summarization platform. Upload a PDF, DOCX, TXT, Markdown, HTML file or URL and get a structured summary streamed live, with automatic strategy routing (Stuff / Map-Reduce / Refine / Recursive), PII scanning, and LLM-as-judge faithfulness scoring.",
    problem:
      "Long documents need summaries that stay faithful to the source, whatever the format or length.",
    approach: [
      "Upload PDF, DOCX, TXT, Markdown, HTML or a URL",
      "Automatic strategy router: Stuff, Map-Reduce, Refine and Recursive",
      "PII scanning before summarization",
      "Summary streamed live over SSE, scored by an LLM-as-judge for faithfulness",
      "FastAPI, Celery, Next.js 14 and LangChain with JWT auth",
    ],
    results: [
      "~50% lower latency",
      "99% factual consistency",
    ],
    stack: ["FastAPI", "Next.js 14", "LangChain", "ChromaDB", "Celery", "SSE"],
    tags: ["FastAPI", "Next.js", "LangChain", "JWT Auth", "SSE Streaming", "Celery"],
    image: "/projects/document-summarizer/01_login_page.png",
    images: [
      "/projects/document-summarizer/01_login_page.png",
      "/projects/document-summarizer/02_register_page.png",
      "/projects/document-summarizer/03_documents_dashboard.png",
      "/projects/document-summarizer/04_document_detail.png",
      "/projects/document-summarizer/05_summary_form_auto.png",
      "/projects/document-summarizer/06_summary_streaming.png",
      "/projects/document-summarizer/07_summary_auto_result.png",
      "/projects/document-summarizer/08_summary_mapreduce_result.png",
      "/projects/document-summarizer/09_summary_refine_result.png",
    ],
    workflow: "/projects/workflows/document-summarizer.svg",
    github: "https://github.com/muzammil5539/Agentic-AI-and-RAG-Projects/tree/main/projects/beginner/document-summarizer",
  },
  {
    id: "conversational-ai-agent",
    title: "Conversational AI Agent",
    category: "genai",
    size: "md",
    outcome: "6 tools · live reasoning traces",
    description:
      "ReAct-style AI agent with tool calling, a visible live thinking panel, and real-time streaming. Built on a LangGraph state graph with persistent SQLite-backed memory, custom tools, and a Next.js chat frontend talking to a FastAPI + WebSocket backend.",
    problem:
      "Show how an agent reasons and uses tools instead of hiding it behind a chat box.",
    approach: [
      "LangGraph ReAct state graph with six tools: Calculator, Weather, DateTime, Web Search, Code Interpreter and RAG Search",
      "Live thinking panel with visible reasoning traces, streamed over WebSocket",
      "SQLite checkpointer for persistent memory",
      "FastAPI backend and a Next.js chat frontend",
    ],
    results: [
      "Visible reasoning for every tool call",
      "Memory that persists across conversations",
    ],
    stack: ["LangGraph", "FastAPI", "WebSocket", "Next.js", "SQLite", "OpenAI"],
    tags: ["LangGraph", "FastAPI", "WebSocket", "Next.js", "ReAct Agent", "SQLite"],
    image: "/projects/conversational-ai-agent/03_chat_welcome_screen.png",
    images: [
      "/projects/conversational-ai-agent/01_onboarding_modal.png",
      "/projects/conversational-ai-agent/02_api_key_setup.png",
      "/projects/conversational-ai-agent/03_chat_welcome_screen.png",
      "/projects/conversational-ai-agent/04_thinking_panel_live.png",
      "/projects/conversational-ai-agent/05_calculator_result.png",
      "/projects/conversational-ai-agent/06_weather_tool_result.png",
      "/projects/conversational-ai-agent/07_reasoning_panel_expanded.png",
      "/projects/conversational-ai-agent/08_multi_turn_chat.png",
      "/projects/conversational-ai-agent/09_persistent_memory_recall.png",
      "/projects/conversational-ai-agent/10_backend_swagger_overview.png",
      "/projects/conversational-ai-agent/11_backend_api_endpoints.png",
    ],
    workflow: "/projects/workflows/conversational-ai-agent.svg",
    github: "https://github.com/muzammil5539/Agentic-AI-and-RAG-Projects/tree/main/projects/beginner/conversational-ai-agent",
  },
  {
    id: "rag-custom-engine",
    title: "RAG Custom Engine",
    category: "genai",
    size: "md",
    outcome: "~20% precision gain over dense baselines",
    description:
      "A complete Retrieval-Augmented Generation pipeline built entirely from scratch — no LangChain, no vector database. Custom HNSW vector store, Okapi BM25 and Reciprocal Rank Fusion, a 3-stage Self-RAG gate (retrieval decision, relevance grading, hallucination check) and contextual compression, all in pure Python. ~20% precision gain over dense-vector baselines.",
    problem:
      "Understand retrieval-augmented generation end to end by building it without a framework or a vector database.",
    approach: [
      "Custom HNSW vector store and Okapi BM25 keyword index in pure Python",
      "Hybrid retrieval with Reciprocal Rank Fusion",
      "3-stage Self-RAG gate: retrieval decision, relevance grading and hallucination check",
      "Contextual compression and a dual-layer memory system",
      "GPT-4o-mini for generation",
    ],
    results: [
      "~20% precision gain over dense-vector baselines",
    ],
    stack: ["Python", "HNSW", "BM25", "Self-RAG", "FastAPI", "GPT-4o-mini"],
    tags: ["Python", "HNSW", "BM25", "Hybrid Retrieval", "Self-RAG", "FastAPI"],
    image: "/projects/rag-custom-engine/01-app-overview.png",
    images: [
      "/projects/rag-custom-engine/01-app-overview.png",
      "/projects/rag-custom-engine/02-pipeline-config.png",
      "/projects/rag-custom-engine/03-document-upload.png",
      "/projects/rag-custom-engine/04-pipeline-trace.png",
      "/projects/rag-custom-engine/05-pipeline-trace-details.png",
      "/projects/rag-custom-engine/06-system-architecture.png",
      "/projects/rag-custom-engine/07-rag-answer.png",
      "/projects/rag-custom-engine/08-cross-session-memory.png",
    ],
    workflow: "/projects/workflows/rag-custom-engine.svg",
    github: "https://github.com/muzammil5539/Agentic-AI-and-RAG-Projects/tree/main/projects/beginner/rag-custom-engine",
  },
  {
    id: "voice-ai-front-desk",
    title: "Voice AI Front Desk Agent",
    category: "genai",
    size: "md",
    outcome: "−40% front-desk handling time",
    description:
      "Developing a real-time conversational AI agent using LiveKit, OpenAI, and ElevenLabs, integrating Silero VAD for seamless voice activity detection. Configured SIP Trunking with logic-based transfer functionality.",
    problem:
      "Front-desk staff spent their time on routine inbound calls.",
    approach: [
      "Real-time agent on LiveKit (WebRTC) with ElevenLabs TTS and OpenAI models",
      "Silero VAD for low-latency interruption handling",
      "Twilio/SIP trunking for inbound calls, with transfer to human staff",
      "LangGraph for multi-state orchestration; an n8n workflow acting as an MCP server for conversation state, prompts and routing",
    ],
    results: [
      "Front-desk handling time reduced by 40%",
      "Inference cost cut 35% through prompt caching",
    ],
    stack: ["LiveKit", "ElevenLabs", "OpenAI", "Silero VAD", "LangGraph", "n8n", "SIP"],
    tags: ["LiveKit", "OpenAI", "ElevenLabs", "Silero VAD", "n8n", "SIP Trunking"],
    image: "/projects/voice-ai.png",
    workflow: "/projects/workflows/voice-ai-front-desk.svg",
  },
  {
    id: "neurofusion-brain-tumor-segmentation",
    title: "Neurofusion: 3D Brain Tumor Segmentation",
    category: "vision",
    size: "md",
    outcome: "85%+ Dice · 1st Place COMPPEC 2025",
    description:
      "Final year project: segmenting brain tumor regions from multi-modal MRI (T1-CE, T2, FLAIR) on the BraTS20 dataset. Benchmarked 3D U-Net against SegFormer3D, selected SegFormer3D, and used GradCAM for explainability and FastAPI for serving.",
    problem:
      "Segment brain tumor regions from multi-modal MRI (T1-CE, T2, FLAIR) accurately, and in a way clinicians can inspect.",
    approach: [
      "BraTS20 dataset with multi-modal MRI inputs",
      "Benchmarked 3D U-Net against SegFormer3D and selected SegFormer3D",
      "GradCAM for explainability and FastAPI for serving",
    ],
    results: [
      "85%+ Dice score",
      "1st Place at COMPPEC 2025",
      "Departmental Silver Medal",
    ],
    stack: ["PyTorch", "SegFormer3D", "3D U-Net", "GradCAM", "FastAPI"],
    tags: ["PyTorch", "SegFormer3D", "3D U-Net", "GradCAM", "FastAPI"],
    image: "/projects/workflows/neurofusion-brain-tumor-segmentation.svg",
    workflow: "/projects/workflows/neurofusion-brain-tumor-segmentation.svg",
    video: "/projects/Segformer3D.mp4",
  },
  {
    id: "weather-aware-truck-routing",
    title: "Weather-Aware Truck Routing",
    category: "backend",
    size: "md",
    outcome: "Safest of three routes, scored on forecast weather",
    description:
      "Compares three road routes between two places and recommends the safest, scored on the weather the truck will actually meet at each checkpoint, given when it leaves and what it carries. Needs no API keys: routing, geocoding and forecasts come from free services, each with a backup provider that takes over when the first one fails.",
    problem:
      "The fastest route on paper can put a loaded truck into wind, rain or snow a few hours after it leaves. Planning needs the forecast for the hour the truck reaches each stretch, not the weather at departure.",
    approach: [
      "Three route options from OSRM, topped up with a side-waypoint detour when the router offers fewer",
      "A checkpoint every 10, 25 or 50 miles, each with the forecast for the hour the truck is expected there",
      "Risk per checkpoint from wind, rain and snow thresholds, raised by the load rules",
      "A recommendation that weighs weather risk against travel time",
      "Leaflet map of every route and checkpoint, plus a corridor heatmap with a 0 to 48 hour forecast slider",
    ],
    results: [
      "148 passing tests: 88 on the Django backend, 60 on the React frontend",
      "Backup providers for routing (FOSSGIS), geocoding (Photon) and forecasts (MET Norway) keep a live demo working",
      "Forecasts cached for 30 minutes per coordinate, so replanning a trip costs nothing upstream",
    ],
    stack: ["Django 5.2", "DRF", "React 19", "TypeScript", "Leaflet", "OSRM", "Open-Meteo"],
    tags: ["Django", "DRF", "React", "TypeScript", "Leaflet", "OSRM"],
    image: "/projects/workflows/weather-aware-truck-routing.svg",
    workflow: "/projects/workflows/weather-aware-truck-routing.svg",
    github: "https://github.com/muzammil5539/weather-aware-truck-routing",
  },
  {
    id: "defect-detection-system",
    title: "Steel Surface Defect Detection",
    category: "vision",
    size: "md",
    outcome: "100% on a 360-image held-out test set (NEU-DET)",
    description:
      "Classifies a photo of a steel surface into one of six NEU-DET defect types and returns the class with a confidence score. The trained model ships as one self-describing ONNX file through an S3-compatible bucket, and a small FastAPI container downloads and verifies it when it starts.",
    problem:
      "Surface defects on steel have to be caught from camera images, and a new model has to reach production without rebuilding the service or ever serving the wrong model.",
    approach: [
      "ResNet-18 fine-tuned on NEU-DET, with the best epoch chosen by validation macro-F1 and early stopping",
      "ONNX export behind a parity gate against the PyTorch model",
      "The ONNX file carries its class names, input size, version and git commit, published to the bucket with a sha256",
      "The container checks the model at startup and exits rather than serve one it cannot verify",
      "Low-confidence predictions are flagged for human review",
    ],
    results: [
      "Accuracy and macro-F1 of 1.0 on 360 held-out test images",
      "A new model ships without an image rebuild: publish it, then restart the service",
      "ResNet-18, MobileNetV3 and EfficientNet-B0 compared on size and latency",
    ],
    stack: ["PyTorch", "ResNet-18", "ONNX Runtime", "FastAPI", "Docker", "S3 (IDrive e2)"],
    tags: ["PyTorch", "ONNX", "FastAPI", "Docker", "Computer vision"],
    image: "/projects/defect-detection-system/sample_grid.png",
    images: [
      "/projects/defect-detection-system/sample_grid.png",
      "/projects/defect-detection-system/test_confusion_matrix.png",
      "/projects/defect-detection-system/learning_curves.png",
    ],
    workflow: "/projects/workflows/defect-detection-system.svg",
    github: "https://github.com/muzammil5539/defect-detection-system",
  },
  {
    id: "fuel-route-optimizer",
    title: "Fuel Route Optimizer",
    category: "backend",
    size: "sm",
    outcome: "~8,150 stations · 500-mile range plan",
    description:
      "Geocoded ~8,150 fuel stations with OSRM routing, an 8-mile corridor filter and a Dijkstra cheapest-fuel plan with a 500-mile range. Regression-tested.",
    problem:
      "Find the cheapest places to refuel along a route while staying within a vehicle's range.",
    approach: [
      "Geocode ~8,150 fuel stations",
      "Route with OSRM and keep stations within an 8-mile corridor",
      "Dijkstra search for the cheapest fuel plan with a 500-mile range",
      "Django service with regression tests",
    ],
    results: [
      "Cheapest-fuel plan for a 500-mile range",
      "Regression-tested",
    ],
    stack: ["Django", "OSRM", "Dijkstra", "Geocoding"],
    tags: ["Django", "OSRM", "Dijkstra", "Geocoding"],
    image: "/projects/workflows/fuel-route-optimizer.svg",
    workflow: "/projects/workflows/fuel-route-optimizer.svg",
    github: "https://github.com/muzammil5539/django_application",
  },
  {
    id: "freight-rates-predictor",
    title: "Freight Rates Predictor",
    category: "ml",
    size: "sm",
    outcome: "End-to-end scikit-learn pipeline",
    description:
      "End-to-end ML pipeline on spatial, load, market-index and temporal features.",
    problem:
      "Predict freight rates from load and market data.",
    approach: [
      "Features built from spatial, load, market-index and temporal data",
      "End-to-end scikit-learn pipeline from raw data to prediction",
    ],
    results: [
      "Complete training-to-prediction pipeline",
    ],
    stack: ["Python", "scikit-learn", "Feature engineering"],
    tags: ["scikit-learn", "Python", "Feature Engineering"],
    image: "/projects/workflows/freight-rates-predictor.svg",
    workflow: "/projects/workflows/freight-rates-predictor.svg",
    github: "https://github.com/muzammil5539/Machine-Learning-Engineer-Assessment-Ena-Spotter",
  },
  {
    id: "self-healing-browser-agent",
    title: "Self-Healing Browser Agent",
    category: "genai",
    size: "sm",
    outcome: "Learns a task once, then replays it with 0 LLM calls",
    description:
      "Browser agent in Python and Playwright that learns a task once with an LLM, replays it with no LLM calls, repairs itself when the website changes, and saves the repair for the next run. Every run logs its LLM calls, tokens and estimated cost.",
    problem:
      "Agents that ask an LLM at every step pay for the same task on every run, while fixed browser scripts break as soon as a site changes its ids, classes or buttons.",
    approach: [
      "Reads each page into a short numbered list of inputs, buttons, links and repeated text, so the model points at an index instead of inventing a selector",
      "Turns each chosen element into the most stable selector that matches only that element, and keeps a fingerprint of it",
      "On replay, a broken step is repaired by fingerprint matching first; one narrow LLM call is made only when there is no clear match",
      "SQLite stores versioned workflows and a log of every run",
      "Passwords are filled in at run time and never saved in the learned path",
    ],
    results: [
      "In the bundled demo, learning takes 5 LLM calls and the replay takes none",
      "After the demo site is redesigned, 4 of 5 saved selectors break: 3 are repaired by rule and 1 with a single LLM call, and the next run is back to none",
      "The demo uses a free offline stand-in for the LLM, so its costs are estimates; any OpenAI-compatible API can be set instead",
      "Unit tests and two end-to-end browser tests run in CI",
    ],
    stack: ["Python", "Playwright", "SQLite", "OpenAI-compatible API", "pytest", "GitHub Actions"],
    tags: ["Python", "Playwright", "Browser agent", "LLM", "SQLite"],
    image: "/projects/workflows/self-healing-browser-agent.svg",
    workflow: "/projects/workflows/self-healing-browser-agent.svg",
    github: "https://github.com/muzammil5539/self-healing-browser-agent",
  },
  {
    id: "ai-directed-courses-and-books",
    title: "AI-Directed Courses, Books and Shop",
    category: "genai",
    size: "sm",
    outcome: "Courses, books and a working shop, produced by directing AI",
    description:
      "Directed AI to produce text courses, PDF books and the shop that sells them: the websites, checkout and paid downloads. The work was deciding what to make and making the calls, not doing every job by hand. The featured course, Break Your Agent First, teaches developers and testers how to test an AI agent.",
    problem:
      "Selling a course or a book takes more than writing it. It also needs a website, a checkout and a way to deliver what was paid for.",
    approach: [
      "Directed AI to write the courses and books and to build the websites that sell them",
      "Made the calls on what to sell, the price and the refund terms",
      "Checkout runs through Polar, which gives the buyer a key that opens what they bought",
      "Paid lessons stay locked until a key is entered",
    ],
    results: [
      "A shop for PDF books and text courses is live on the web",
      "The featured course has eight modules, a final task and four bonus lessons, with labs that run offline",
      "Its first lesson is free to read",
    ],
    stack: ["Generative AI", "Cloudflare Pages", "Polar", "Python labs"],
    tags: ["Generative AI", "Courses", "Cloudflare Pages", "Polar"],
    image: "/projects/workflows/ai-directed-courses-and-books.svg",
    workflow: "/projects/workflows/ai-directed-courses-and-books.svg",
    links: [
      { label: "The course", href: "https://agent-testing-course.pages.dev" },
      { label: "The shop", href: "https://plain-pdf-books.pages.dev" },
    ],
  },
  {
    id: "vak-agent-skills",
    title: "VAK Agent Skills",
    category: "genai",
    size: "sm",
    outcome: "5 skills for default-deny agent policies",
    description:
      "Instruction-only agent skills for writing default-deny agent policies, reviewing them, threat-modelling an agent's tool access, reading a tamper-evident audit log, and fail-closed hardening of hook configs across Claude Code, Cursor, Codex, Gemini and Copilot.",
    problem:
      "Teams adopting coding agents need to write and review agent policies and hook configs, and most have no worked guidance for doing it safely.",
    approach: [
      "policy-authoring: default-deny policies in YAML ABAC or Cedar, with worked examples",
      "policy-review: checklist audit for over-permissive or shadowed rules",
      "agent-threat-model: tools, data flows and trust boundaries mapped to a policy outline",
      "audit-log-reading: verify a hash-chained or Merkle-tree audit log, including VAK's receipts",
      "agent-hook-hardening: fail-closed hook configs for five coding agents",
    ],
    results: [
      "Useful with or without VAK installed",
      "References to VAK checked against VAK 0.4.0",
    ],
    stack: ["Agent skills", "Cedar", "YAML ABAC", "Claude Code"],
    tags: ["Agent skills", "Cedar", "Policy", "Claude Code"],
    image: "/projects/workflows/vak-agent-skills.svg",
    workflow: "/projects/workflows/vak-agent-skills.svg",
    github: "https://github.com/muzammil5539/vak-agent-skills",
  },
  {
    id: "job-board-search",
    title: "Job Board Search",
    category: "backend",
    size: "sm",
    outcome: "5 job boards in one filterable page",
    description:
      "Single-file job search tool and Claude Code skill. Searches Lever, Ashby, Greenhouse, WorkingNomads and RemoteOK through their public JSON APIs, renders the results as a filterable HTML page, resolves a company to its job board, and scores a resume against a job description.",
    problem:
      "Job postings are spread across many applicant tracking systems, each searched one company at a time.",
    approach: [
      "Public JSON APIs of five boards, with whole-word keyword matching",
      "Resolves a company name or careers URL to its board, and discovers new boards from JSON-LD postings",
      "Writes jobs.json and a self-contained, filterable jobs.html",
      "Heuristic ATS score of a resume against a job description, plus interview prep sheets",
    ],
    results: [
      "54 offline tests, no network needed",
      "Runs as a Claude Code skill or a plain CLI",
    ],
    stack: ["Python", "requests", "Claude Code skill"],
    tags: ["Python", "CLI", "Claude Code"],
    image: "/projects/workflows/job-board-search.svg",
    workflow: "/projects/workflows/job-board-search.svg",
    github: "https://github.com/muzammil5539/job-board-search",
  },
  {
    id: "antigravity-downloader",
    title: "Antigravity Downloader",
    category: "backend",
    size: "sm",
    outcome: "A download queue that survives restarts",
    description:
      "Local yt-dlp web app with a persistent download queue, a scheduler for channels and playlists, and an ffmpeg converter. Runs on your own machine and listens on localhost.",
    problem:
      "Downloading and converting media from the command line has no queue, no schedule and no recovery when the machine restarts.",
    approach: [
      "Queue with pause, resume, cancel and retry per video or per playlist",
      "Every job lives in SQLite; anything mid-flight goes back in the queue on start",
      "Schedules check a channel or playlist daily, every N minutes or once, fetching only new videos",
      "ffmpeg conversion between MP4, MKV, WebM, MP3, M4A and Opus, never upscaling",
    ],
    results: [
      "Downloads continue from the partial file after a restart",
      "Warns when its yt-dlp copy is more than 90 days old",
    ],
    stack: ["Python", "FastAPI", "yt-dlp", "SQLite", "ffmpeg"],
    tags: ["Python", "FastAPI", "yt-dlp", "SQLite"],
    image: "/projects/workflows/antigravity-downloader.svg",
    workflow: "/projects/workflows/antigravity-downloader.svg",
    github: "https://github.com/muzammil5539/ytdlp-ui-app",
  },
  {
    id: "collaborative-docs-editor",
    title: "Collaborative Docs Editor",
    category: "backend",
    size: "sm",
    outcome: "Edit, import and share documents by access level",
    description:
      "Lightweight collaborative document editor: create and format documents in the browser, import a file as a new document, and share it with a teammate as editor or viewer, all persisted across refreshes. Built in a 4 to 6 hour timebox.",
    problem:
      "A small team needs to write, import and share documents with the right access, without a heavyweight editor suite.",
    approach: [
      "TipTap rich-text editor with autosave",
      "File import into a new document through a sanitised HTML subset that round-trips losslessly",
      "Sharing with one teammate at a chosen access level, enforced on the server",
      "Next.js with Prisma and SQLite",
    ],
    results: [
      "Tests for access rules, the import pipeline and the sharing round-trip",
      "Seeded accounts show sharing from both sides",
    ],
    stack: ["Next.js", "React", "TipTap", "Prisma", "SQLite", "Vitest"],
    tags: ["Next.js", "TipTap", "Prisma", "SQLite"],
    image: "/projects/collaborative-docs-editor/editor.png",
    images: [
      "/projects/collaborative-docs-editor/editor.png",
      "/projects/collaborative-docs-editor/documents-list.png",
      "/projects/collaborative-docs-editor/share-dialog.png",
    ],
    workflow: "/projects/workflows/collaborative-docs-editor.svg",
    github: "https://github.com/muzammil5539/ajaia-collab-docs",
  },
  {
    id: "qadri-traders",
    title: "Qadri Traders",
    category: "backend",
    size: "sm",
    outcome: "Live e-commerce website",
    description:
      "E-commerce website built and deployed on Vercel.",
    problem:
      "Qadri Traders needed an online storefront for its products.",
    approach: [
      "E-commerce website built and deployed on Vercel",
    ],
    results: [
      "Live at qadri-traders.vercel.app",
    ],
    stack: ["E-commerce", "Vercel"],
    tags: ["E-commerce", "Vercel"],
    image: "/projects/workflows/qadri-traders.svg",
    workflow: "/projects/workflows/qadri-traders.svg",
    live: "https://qadri-traders.vercel.app/",
  },
  {
    id: "rag-langchain-chroma",
    title: "RAG LangChain Chroma",
    category: "genai",
    size: "sm",
    outcome: "Hybrid search + dual-layer memory",
    description:
      "Production-ready RAG application built with FastAPI and LangChain, featuring hybrid search (HNSW vector search + BM25), a dual-layer memory system that summarizes past sessions, and a clean single-page UI for grounded, cited answers over your own documents.",
    problem:
      "Answer questions over your own documents with grounded, cited responses.",
    approach: [
      "Hybrid search combining HNSW vector search and BM25 in ChromaDB",
      "Dual-layer memory: in-chat session memory and LLM-summarized cross-chat memory",
      "FastAPI backend with a single-page UI and GPT-4o-mini",
    ],
    results: [
      "Cited answers grounded in uploaded documents",
    ],
    stack: ["LangChain", "ChromaDB", "FastAPI", "GPT-4o-mini"],
    tags: ["LangChain", "ChromaDB", "FastAPI", "Hybrid Search", "GPT-4o-mini"],
    image: "/projects/rag-langchain-chroma/01-page-ui.png",
    images: [
      "/projects/rag-langchain-chroma/01-page-ui.png",
      "/projects/rag-langchain-chroma/02-rag-in-action-a.png",
      "/projects/rag-langchain-chroma/02-rag-in-action-b.png",
      "/projects/rag-langchain-chroma/02-rag-in-action-c.png",
    ],
    workflow: "/projects/workflows/rag-langchain-chroma.svg",
    github: "https://github.com/muzammil5539/Agentic-AI-and-RAG-Projects/tree/main/projects/beginner/rag-langchain-chroma",
  },
  {
    id: "camera-data-pipeline",
    title: "Data Pipeline & Integrity System",
    category: "backend",
    size: "sm",
    outcome: "Clean attendance data from NVR logs",
    description:
      "Engineered Python scripts to interface with Hikvision NVR systems for fetching raw logs, and designed logic filters to clean noisy camera data (duplicate records/non-attendance) for accurate HR tracking.",
    problem:
      "Raw attendance logs from Hikvision NVR cameras were noisy, with duplicate records and non-attendance events.",
    approach: [
      "Python scripts pull raw logs from Hikvision NVR systems",
      "Logic filters remove duplicate records and non-attendance events",
      "Cleaned data loaded into a database for HR attendance analytics",
    ],
    results: [
      "Accurate HR attendance tracking from camera data",
    ],
    stack: ["Python", "Hikvision NVR", "Data pipeline"],
    tags: ["Python", "Hikvision NVR", "Data Pipeline", "Analytics"],
    image: "/projects/data-pipeline.png",
    workflow: "/projects/workflows/camera-data-pipeline.svg",
  },
  {
    id: "luggage-threat-detection",
    title: "Luggage Threat Detection",
    category: "vision",
    size: "sm",
    outcome: "ANN threat classifier",
    description:
      "Developed ANN architecture for image classification of potential threats in luggage images with high accuracy in threat identification.",
    problem:
      "Spot potential threats in luggage images.",
    approach: [
      "ANN architecture for image classification",
      "OpenCV preprocessing",
    ],
    results: [
      "High accuracy in threat identification",
    ],
    stack: ["Python", "ANN", "OpenCV"],
    tags: ["Python", "ANN", "OpenCV", "Image Classification"],
    image: "/projects/luggage.jpg",
    workflow: "/projects/workflows/luggage-threat-detection.svg",
  },
  {
    id: "license-plate-recognition",
    title: "License Plate Recognition",
    category: "vision",
    size: "sm",
    outcome: "Edge-based plate localization",
    description:
      "Created pipeline for license plate localization using edge detection and implemented robust plate isolation system.",
    problem:
      "Locate license plates in vehicle images.",
    approach: [
      "Edge detection for plate localization",
      "Robust plate isolation",
    ],
    results: [
      "Working localization and isolation pipeline",
    ],
    stack: ["Python", "OpenCV", "NumPy"],
    tags: ["Python", "OpenCV", "NumPy", "Computer Vision"],
    image: "/projects/licencse_plate.png",
    workflow: "/projects/workflows/license-plate-recognition.svg",
  },
  {
    id: "braille-digits-recognition",
    title: "Braille Digits Recognition",
    category: "vision",
    size: "sm",
    outcome: "Dot-pattern digit recognition",
    description:
      "Built system to recognize Braille characters through dot pattern analysis and distance metrics for character differentiation.",
    problem:
      "Recognize Braille characters from images.",
    approach: [
      "Dot pattern analysis",
      "Distance metrics to differentiate characters",
    ],
    results: [
      "Recognizes Braille digits from dot patterns",
    ],
    stack: ["Python", "OpenCV", "Pattern recognition"],
    tags: ["Python", "OpenCV", "Pattern Recognition"],
    image: "/projects/Braille.png",
    workflow: "/projects/workflows/braille-digits-recognition.svg",
  },
  {
    id: "cat-dog-classification",
    title: "Cat Dog Classification",
    category: "ml",
    size: "sm",
    outcome: "CNN regularization comparison",
    description:
      "Implemented CNN models with and without pooling and dropout layers, demonstrating regularization techniques.",
    problem:
      "Show how pooling and dropout change a CNN's behaviour.",
    approach: [
      "CNN models with and without pooling and dropout layers",
      "Side-by-side comparison of the regularization effect",
    ],
    results: [
      "Clear comparison of regularization techniques",
    ],
    stack: ["Python", "TensorFlow", "Keras", "CNN"],
    tags: ["Python", "TensorFlow", "Keras", "CNN"],
    image: "/projects/classification.png",
    workflow: "/projects/workflows/cat-dog-classification.svg",
  },
  {
    id: "skin-image-segmentation",
    title: "Skin Image Segmentation",
    category: "vision",
    size: "sm",
    outcome: "Segmentation scored with IoU",
    description:
      "Designed segmentation system using Connected Component Labeling and achieved accurate results with IoU metrics.",
    problem:
      "Segment skin lesions from images.",
    approach: [
      "Connected Component Labeling",
      "IoU metric to evaluate masks",
    ],
    results: [
      "Accurate segmentation results measured by IoU",
    ],
    stack: ["Python", "OpenCV", "Image segmentation"],
    tags: ["Python", "OpenCV", "Image Segmentation"],
    image: "/projects/skin.png",
    workflow: "/projects/workflows/skin-image-segmentation.svg",
  },
  {
    id: "retinal-image-segmentation",
    title: "Retinal Image Segmentation",
    category: "vision",
    size: "sm",
    outcome: "Vessel segmentation by thresholding",
    description:
      "Developed method for segmenting retinal structures using point and multi-level thresholding techniques.",
    problem:
      "Segment retinal structures such as vessels.",
    approach: [
      "Point thresholding and multi-level thresholding",
      "Morphological operations to clean the mask",
    ],
    results: [
      "Segmented retinal structures without a learned model",
    ],
    stack: ["Python", "OpenCV", "Medical imaging"],
    tags: ["Python", "OpenCV", "Medical Imaging"],
    image: "/projects/retinal.png",
    workflow: "/projects/workflows/retinal-image-segmentation.svg",
  },
];

export const getProject = (id: string) => projects.find((p) => p.id === id);

export function getAdjacentProjects(id: string) {
  const i = projects.findIndex((p) => p.id === id);
  return { previous: i > 0 ? projects[i - 1] : undefined, next: i >= 0 ? projects[i + 1] : undefined };
}
