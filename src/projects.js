import bookmark from "./images/bookmark-plus.webp";
import proxy from "./images/container-proxy.webp";
import mouse from "./images/easy-mouse.webp";
import gpu from "./images/gpu-monitor.webp";
import jarvis from "./images/jarvis.webp";
import localRealtime from "./images/local-realtime.webp";
import parakeet from "./images/parakeet.webp";
import promptGuard from "./images/prompt-guard.webp";
import realtime from "./images/realtime-ui.webp";
import crawl from "./images/supa-crawl.webp";
import tokenSpeed from "./images/token-speed.webp";
import voice from "./images/voice-chat.webp";
import messenger from "./images/whatsup.webp";

export const github = "https://github.com/bigsk1";
export const website = "https://bigsk1.com/";

export const featured = {
  name: "Jarvis Voice",
  repo: "jarvis-voice",
  type: "Self-hosted AI assistant",
  description:
    "A voice assistant with memory, tools, and workflows. It runs against cloud models, or entirely on your own machine with Ollama and local speech recognition and text-to-speech.",
  tags: ["Python", "Ollama", "Voice", "Workflows"],
  image: jarvis,
  alt: "Jarvis Voice conversation workspace showing tool results and saved chats",
  link: [website + "jarvis-voice", "Project page"],
};

export const projects = [
  {
    name: "Token Speed",
    repo: "token-speed",
    type: "Desktop app",
    description:
      "See what a tokens-per-second figure looks like. Type a number from a hardware review and a reply streams in at that rate, alone or side by side with other speeds.",
    tags: ["Windows", "macOS", "Linux"],
    image: tokenSpeed,
    alt: "Token Speed artwork comparing a reply streaming at 15 and at 150 tokens per second",
  },
  {
    name: "WhatsUp",
    repo: "whatsup",
    type: "Desktop messenger",
    description:
      "One-to-one messaging for Windows and Linux. Pair two machines once, then send messages, share files, and make encrypted voice or video calls.",
    tags: ["Windows", "Linux", "WireGuard"],
    image: messenger,
    alt: "WhatsUp desktop messenger showing its appearance settings",
  },
  {
    name: "Easy Mouse Connect",
    repo: "easy-mouse-connect",
    type: "Desktop utility",
    description:
      "Share one mouse and keyboard across two Windows PCs. Move the pointer across a screen edge to switch machines; the clipboard follows.",
    tags: ["Windows", "LAN", "Input sharing"],
    image: mouse,
    alt: "Easy Mouse Connect settings showing two paired Windows PCs",
  },
  {
    name: "Prompt Guard",
    repo: "prompt-guard",
    type: "AI security service",
    description:
      "An API that scores untrusted text for prompt injection. Send it a web page, email, or tool output and it returns a score and whether that score crossed your threshold.",
    tags: ["Python", "FastAPI", "Docker"],
    image: promptGuard,
    alt: "Prompt Guard artwork showing a scan request and its scored response",
  },
  {
    name: "Parakeet STT",
    repo: "parakeet",
    type: "Speech-to-text server",
    description:
      "Run NVIDIA Parakeet on your own machine with Docker. It serves an OpenAI-compatible transcription endpoint, so existing apps can use it in place of the cloud.",
    tags: ["Python", "NVIDIA", "Docker"],
    image: parakeet,
    alt: "Parakeet STT artwork showing an audio file transcribed to a JSON response",
  },
  {
    name: "Local Realtime",
    repo: "realtime",
    type: "Voice AI",
    description:
      "A GPU deployment of Hugging Face's speech-to-speech pipeline behind an OpenAI Realtime-compatible API. Speech recognition, the language model, and speech synthesis all stay local.",
    tags: ["Faster Whisper", "Ollama", "Qwen3-TTS"],
    image: localRealtime,
    alt: "Local Realtime web client showing a voice conversation and voice settings",
  },
  {
    name: "Supa Crawl Chat",
    repo: "supa-crawl-chat",
    type: "Web crawling & search",
    description:
      "Crawl websites with Crawl4AI, index the results in Supabase, and search or chat with the pages you collected.",
    tags: ["Crawl4AI", "Supabase", "Docker"],
    image: crawl,
    alt: "Supa Crawl Chat dashboard showing crawl, search, and chat actions",
  },
  {
    name: "Bookmark Plus",
    repo: "bookmark-plus",
    type: "Bookmark manager",
    description:
      "A self-hosted manager for Firefox bookmarks. Import and organize your library; built with Rust and SQLite, with optional local semantic search.",
    tags: ["Rust", "SQLite", "Docker"],
    image: bookmark,
    alt: "Bookmark Plus dark-mode library showing sample bookmarks",
  },
  {
    name: "Container Proxy",
    repo: "container-proxy",
    type: "Firefox extension",
    description:
      "Give each Firefox container its own proxy. Manage HTTP, HTTPS, and SOCKS routes independently and keep settings in your Firefox profile.",
    tags: ["Firefox", "WebExtensions"],
    image: proxy,
    alt: "Container Proxy artwork showing separate proxy routes for Firefox containers",
    link: [
      "https://addons.mozilla.org/en-US/firefox/addon/container-proxy-v1-0-3/",
      "Firefox Add-ons",
    ],
  },
  {
    name: "Voice Chat AI",
    repo: "voice-chat-ai",
    type: "Voice AI",
    description:
      "Talk with cloud or local models in a browser. Mix and match providers for conversation, speech recognition, and speech synthesis.",
    tags: ["Python", "Ollama", "Speech"],
    image: voice,
    alt: "Voice Chat AI interface showing a conversation and speech settings",
    stars: "470+",
  },
  {
    name: "GPU Monitor",
    repo: "gpu-monitor",
    type: "Infrastructure dashboard",
    description:
      "See NVIDIA GPU utilization, memory, temperatures, and processes in real time from a dashboard that runs in Docker.",
    tags: ["NVIDIA", "Docker", "Telemetry"],
    image: gpu,
    alt: "GPU Monitor dashboard with live utilization charts and process metrics",
  },
  {
    name: "OpenAI Realtime UI",
    repo: "openai-realtime-ui",
    type: "Voice AI",
    description:
      "A browser workbench for live voice conversations using the OpenAI Realtime API, with tool calls and webhook support.",
    tags: ["Realtime API", "Voice", "Webhooks"],
    image: realtime,
    alt: "OpenAI Realtime UI showing the chat and tool configuration panels",
  },
];

export const timeline = [
  {
    date: "2026",
    title: "Desktop apps and local AI services",
    description:
      "Built WhatsUp, Easy Mouse Connect, Bookmark Plus, and Token Speed. Expanded local AI work with self-hosted speech recognition, speech synthesis, and document parsing.",
    repos: [
      ["whatsup", "WhatsUp"],
      ["token-speed", "Token Speed"],
      ["parakeet", "Parakeet STT"],
      ["Qwen3-TTS-Openai-Fastapi", "Qwen3 TTS"],
      ["ovis-fastapi", "OvisOCR2"],
    ],
  },
  {
    date: "2025",
    title: "Jarvis Voice, a site crawler, and a Firefox extension",
    description:
      "Started Jarvis Voice, built Supa Crawl Chat for searching crawled sites, and released Container Proxy for Firefox.",
    repos: [
      ["jarvis-voice", "Jarvis Voice"],
      ["supa-crawl-chat", "Supa Crawl Chat"],
      ["container-proxy", "Container Proxy"],
    ],
  },
  {
    date: "2024",
    title: "First public releases",
    description:
      "Released Voice Chat AI and GPU Monitor.",
    repos: [
      ["voice-chat-ai", "Voice Chat AI"],
      ["gpu-monitor", "GPU Monitor"],
    ],
  },
  {
    date: "2020–23",
    title: "Linux servers and Proxmox at home",
    description:
      "Built Linux servers, virtualized workloads with Proxmox, and took projects from local scripts to containerized web apps.",
  },
  {
    date: "2016",
    title: "A Magento store",
    description:
      "Running an online store led me into PHP, web development, and building the tools I needed to run it.",
  },
];
