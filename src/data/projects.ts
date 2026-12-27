export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveUrlLabel?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Odds Arbitrage Finder",
    description:
      "Live odds aggregator and arbitrage finder in Go with Python backtesting: pluggable bookmaker providers behind a resilience layer (retries with backoff and jitter, rate-limit spacing, circuit breaker), polling into an in-memory market store with stale-price exclusion, multi-book best-price comparison against no-vig consensus probabilities, two-way and three-way arbitrage detection with the stake split that equalizes payouts, threshold alerting with dedupe and cooldown, fractional Kelly staking against a tracked bankroll, append-only JSONL persistence with crash-tolerant restore, a read-only CLI for markets, arbitrages, and daily reports, episode-based backtest replay, and benchmarks scored against planted arbitrages, plus a self-checking demo.",
    tags: ["Go", "Python", "Arbitrage", "Kelly Criterion", "Backtesting"],
    githubUrl: "https://github.com/pelavarthi/odds-arbitrage-finder",
  },
  {
    title: "Fantasy Lineup Optimizer",
    description:
      "Daily-fantasy lineup optimizer in Python: DraftKings-style contest model with 9 slots and a $50,000 salary cap, CSV projection ingestion with line-numbered validation, an exact branch-and-bound search with dominated-player pruning and a salary-priced upper bound, diverse lineup building under max-overlap and exposure caps, ownership-adjusted contrarian scoring for tournaments, locked and banned players with salary floor and per-team limits, backtesting against historical slates with projection error and regret versus the hindsight lineup, and a CLI plus a self-checking demo on a sample slate.",
    tags: ["Python", "Branch and Bound", "Optimization", "DFS", "Backtesting"],
    githubUrl: "https://github.com/pelavarthi/fantasy-lineup-optimizer",
  },
  {
    title: "Real-Time Voice Agent Pipeline",
    description:
      "Real-time voice agent pipeline in Python: microphone capture through a ring buffer, energy-based voice activity detection, streaming speech-to-text with fake and Whisper adapters, an LLM turn loop with conversation state, text-to-speech with fake and OpenAI adapters, a WebSocket audio server so a browser can stream mic audio, barge-in that stops the reply when you start talking, turn-taking polish with endpoint tuning and backchannels, per-call memory that remembers facts about you, weather and time tools the agent speaks back, and benchmarks for every stage against an 800 ms latency budget, plus an end-to-end demo that checks every guarantee.",
    tags: ["Python", "Streaming STT", "WebSocket", "LLM", "Barge-In"],
    githubUrl: "https://github.com/pelavarthi/voice-agent-pipeline",
  },
  {
    title: "LLM Eval Platform",
    description:
      "LLM eval platform in Python: golden datasets with schema validation, a runner with pluggable models, scorers for exact match, word overlap, and an LLM judge, prompt regression tests that fail when a prompt change makes answers worse, side-by-side model and prompt comparisons with Markdown and HTML reports, judge calibration against human labels with Cohen's kappa, and per-run cost and latency tracking with budget caps, plus an end-to-end demo that checks every guarantee.",
    tags: ["Python", "LLM Eval", "Prompt Regression", "LLM Judge", "Calibration"],
    githubUrl: "https://github.com/pelavarthi/llm-eval-platform",
  },
  {
    title: "Prediction Market",
    description:
      "Kalshi-style prediction market in Go: binary event markets priced by an LMSR automated market maker that moves the line with order flow, live cash-out before settlement, server-sent-events live prices, a REST API for markets, orders, positions, and cash-out, JSON snapshot persistence so the book survives a restart, per-user exposure limits, and a CLI demo client, plus an end-to-end demo that checks every dollar reconciles.",
    tags: ["Go", "LMSR", "Market Making", "Real-Time", "SSE"],
    githubUrl: "https://github.com/pelavarthi/prediction-market",
  },
  {
    title: "RAG from Scratch",
    description:
      "Retrieval-augmented generation in Python + Go, built from scratch: document ingestion with sentence, recursive, and semantic chunking plus dedup, a pluggable embedding interface with a hashing baseline, in-memory vector search with cosine similarity, hybrid BM25 + vector search fused by reciprocal rank, MMR reranking, cited answer generation with verified citations, a golden-Q&A eval harness, incremental indexing with a file watcher, and a Go retrieval API server with a from-scratch HNSW index, query caching, rate limiting, and API keys, plus benchmarks and a tuning sweep.",
    tags: ["Python", "Go", "RAG", "Vector Search", "HNSW", "Embeddings"],
    githubUrl: "https://github.com/pelavarthi/rag-from-scratch",
  },
  {
    title: "Collaborative Editor",
    description:
      "Real-time collaborative text editor in Rust + TypeScript: operational transformation core, WebSocket rooms with ordered broadcast, live cursors and presence, undo and redo that compose with OT, rich text with bold, italic and links, documents list with sharing links and server-enforced read-only access, snapshot + op-log persistence, offline mode with conflict resolution, and a chaos test with lag and dropped messages.",
    tags: ["Rust", "TypeScript", "WebSocket", "Operational Transformation", "Real-Time"],
    githubUrl: "https://github.com/pelavarthi/collaborative-editor",
  },
  {
    title: "ML Inference Server",
    description:
      "ML inference server in Python + Rust: FastAPI serving with dynamic batching, streaming predictions, an async job queue, Rust PyO3 preprocessing, model versioning with A/B tests, prediction caching, quantization, latency percentiles, token-bucket rate limiting, and Docker deployment, with a demo client and a measured benchmark report.",
    tags: ["Python", "Rust", "FastAPI", "PyO3", "ML Serving", "Docker"],
    githubUrl: "https://github.com/pelavarthi/ml-inference-server",
  },
  {
    title: "Distributed Key-Value Store",
    description:
      "Distributed key-value store in Go: in-memory KV with TTL, write-ahead log with crash recovery, leader election, majority-commit log replication, failover with follower catch-up, and sharding over a consistent hash ring, served over HTTP and gRPC.",
    tags: ["Go", "Distributed Systems", "gRPC", "Replication", "Consensus"],
    githubUrl: "https://github.com/pelavarthi/distributed-kv-go",
  },
  {
    title: "CIO Clearinghouse",
    description:
      "Full-stack club discovery platform for UVA student organizations with authenticated profiles, searchable club listings, membership tracking, favorites, direct messaging, and role-based admin approval workflows.",
    tags: ["Django", "Python", "Auth", "Messaging", "Role-Based Access"],
    githubUrl: "https://github.com/pelavarthi/CIOClearinghouse",
  },
  {
    title: "Othello AI",
    description:
      "Othello game engine with GUI featuring multiple AI opponents using minimax and alpha-beta pruning strategies.",
    tags: ["Python", "Minimax", "Alpha-Beta Pruning", "Game AI"],
    githubUrl:
      "https://github.com/pelavarthi/Artificial-Intelligence/tree/main/Unit%203",
    demoUrl: "/projects/othello",
  },
  {
    title: "COVLIAS 1.0 Study",
    description:
      "Analysis of ML models' ability to predict COVID severity from CT scans. Co-authored paper published in the journal Diagnostics.",
    tags: ["Machine Learning", "Research", "Medical Imaging"],
    liveUrl: "https://pubmed.ncbi.nlm.nih.gov/34829372/",
    liveUrlLabel: "Learn More",
  },
  {
    title: "AR Drone Control",
    description:
      "An intuitive augmented reality drone control system where users control drone movements via hand gestures. Presented findings at TJSTAR.",
    tags: ["Unity", "Flask", "Python", "Mixed Reality"],
    liveUrl: "https://docs.google.com/presentation/d/1EO5hcERbS8VcNu1L2MWJ6d4nRspYdyikLplJnwtp2Gk/edit?usp=sharing",
    liveUrlLabel: "Learn More",
  },
  {
    title: "PickupGame",
    description:
      "A platform to help users find and organize local basketball pickup games.",
    tags: ["Full-stack"],
    githubUrl: "https://github.com/pelavarthi/PickupGame",
  },
  {
    title: "Neural Network from Scratch",
    description:
      "Multi-layer neural network built without libraries, implementing forward propagation, backpropagation, and gradient descent to classify 2D points. Trained on 30k samples.",
    tags: ["Python", "Neural Networks", "Backpropagation"],
    githubUrl:
      "https://github.com/pelavarthi/Artificial-Intelligence/blob/main/Unit%206/Unit6Lab3.py",
  },
  {
    title: "Crossword Generator",
    description:
      "Generates symmetric crossword puzzles using backtracking, constraint satisfaction, regex pattern matching, and flood-fill connectivity validation.",
    tags: ["Python", "Backtracking", "Constraint Satisfaction"],
    githubUrl:
      "https://github.com/pelavarthi/Artificial-Intelligence/blob/main/Unit%205/crossword.py",
  },
  {
    title: "Portfolio",
    description:
      "This website you're currently on!",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/pelavarthi/portfolio",
  },
];
