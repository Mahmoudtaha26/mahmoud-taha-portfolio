// ======================= CONTENT (edit me) =======================
const NAME = "Mahmoud Taha";
const FIRST_NAME = "MAHMOUD";
const LAST_NAME = "TAHA";

const SERVICES = [
  {
    num: "01",
    title: "Cybersecurity & DFIR",
    img: "assets/svc-cyber.jpg",
    desc: "Google Cybersecurity & Cisco CCNA certified. Custom Python Mini-SIEM, DFIR labs (Volatility, YARA, Wireshark), Burp Suite audits, SAML / SQLi / Broken Access Control research, and hardened Flask apps.",
    tags: ["Google Cybersecurity", "Cisco CCNA", "Volatility & YARA", "Burp Suite", "Mini-SIEM", "SAML / OWASP"],
  },
  {
    num: "02",
    title: "AI & Computer Vision",
    img: "assets/svc-ai.jpg",
    desc: "End-to-end YOLO & CNN pipelines across CUDA and Google Colab, Label Studio dataset curation, OpenCV aluminum defect & live IP-camera face detection, local Ollama/LM Studio LLMs, and local FLUX image generation.",
    tags: ["OpenCV", "YOLO & CNN", "Label Studio", "Ollama / LM Studio", "Local FLUX", "Pandas"],
  },
  {
    num: "03",
    title: "Embedded, IoT & Hardware",
    img: "assets/svc-iot.jpg",
    desc: "Raspberry Pi Sign Language Translator & mobile control, ESP32-CAM ChatGPT integration, ESP8266 Firebase sensors, custom ESP32 calculator mods, LiDAR robotics, ICS/SCADA Cisco RIP routing, and 3D printing (.glb/.stl).",
    tags: ["Raspberry Pi", "ESP32-CAM / ESP8266", "LiDAR & Robotics", "Purdue SCADA", "3D Printing", "USB HID"],
  },
  {
    num: "04",
    title: "Cloud, DevOps & Linux",
    img: "assets/svc-cloud.jpg",
    desc: "Cisco Linux certified on Arch & Kali Linux (GRUB, Hyprland, VirtualBox). Docker & Kubernetes (kubectl, YAML manifests, RBAC), AWS S3, Firebase, Vercel, Discord DB bots, and batch/server automation.",
    tags: ["Cisco Linux", "Kubernetes / kubectl", "Docker", "Arch & Kali", "AWS S3 / Firebase", "Discord Bots"],
  },
  {
    num: "05",
    title: "Full-Stack & Compilers",
    img: "assets/svc-swe.jpg",
    desc: "Laravel & React apps, Netflix-style media streaming, C++/Qt Quick native desktop utilities, Python Toy Compiler (lexer & CFG), GUI virtual file system, and Midpoint Circle graphics algorithms.",
    tags: ["Laravel / React", "C++ / Qt", "Python / Flask", "Next.js / Node", "Toy Compiler (CFG)", "PHP / SQL"],
  },
  {
    num: "06",
    title: "Game Dev & 3D Media",
    img: "assets/svc-game.jpg",
    desc: "Unreal Engine 5 cross-platform packaging (Windows to Mac), Unity 6/3D survival & arcade games, Godot scripting, RPG Maker MV sprite production, Frost Escape Room UI, and directed AI-generated short film series.",
    tags: ["Unreal Engine 5", "Unity 6 / C#", "Godot", "RPG Maker MV", "Three.js", "AI Cinema"],
  },
];

const PROJECTS = [
  {
    group: "AI & Vision",
    cat: "AI · YOLO · CNN · OpenCV",
    title: "Industrial Inspection & YOLO Pipeline",
    img: "assets/svc-ai.jpg",
    text: "End-to-end YOLO & CNN vision pipeline across local CUDA and Colab — Label Studio dataset curation, OpenCV aluminum defect recognition, spectral AI, and live camera inference for an autonomous inspection robot.",
    tags: ["OpenCV", "YOLO CUDA", "CNN", "Label Studio", "Spectral AI"],
  },
  {
    group: "IoT & Hardware",
    cat: "Raspberry Pi · Computer Vision",
    title: "Raspberry Pi Sign Language Translator",
    img: "assets/svc-iot.jpg",
    text: "Hardware-based real-time sign language translation system engineered on Raspberry Pi, paired with smartphone remote Raspberry Pi control and custom 3D-printed enclosures.",
    tags: ["Raspberry Pi", "Embedded CV", "Remote Control", "3D Printing"],
  },
  {
    group: "IoT & Hardware",
    cat: "ESP32-CAM · ESP8266 · Firebase",
    title: "ESP32-CAM AI & Smart IoT Suite",
    img: "assets/svc-iot.jpg",
    text: "Integrated ESP32-CAM with ChatGPT for AI hardware interaction, plus Firebase-connected ESP8266 Smart Trash Monitor, Ultrasonic LED Controller, and a custom-engineered ESP32 Calculator Mod.",
    tags: ["ESP32-CAM", "ChatGPT API", "ESP8266", "Firebase", "Ultrasonic"],
  },
  {
    group: "Security & Systems",
    cat: "SOC · DFIR · AppSec",
    title: "Mini-SIEM & DFIR Security Lab",
    img: "assets/svc-cyber.jpg",
    text: "Python SIEM correlating CIDDS-001, Apache, DNS C2, SSH and Sysmon logs alongside a DFIR/AppSec lab (Volatility, YARA, Wireshark, Burp Suite) covering SQLi, Broken Access Control and SAML research.",
    tags: ["Python SIEM", "Volatility", "YARA", "Burp Suite", "SAML / SQLi"],
  },
  {
    group: "Security & Systems",
    cat: "Hardening · ICS / SCADA",
    title: "SecureShop & Purdue SCADA SOC",
    img: "assets/svc-cyber.jpg",
    text: "Hardened Flask 3.1 + SQLite platform enforcing 21/21 security controls with 62/62 attack tests passing, paired with ICS Purdue Model network segmentation and Cisco RIP routing.",
    tags: ["Flask 3.1", "62/62 Tests", "Purdue ICS", "Cisco RIP"],
  },
  {
    group: "Security & Systems",
    cat: "Compilers · OS · Graphics",
    title: "Toy Compiler & Virtual File System GUI",
    img: "assets/svc-linux.jpg",
    text: "Custom Python compiler with lexical analysis and Context-Free Grammar (CFG) output, a GUI-extended virtual file system, and a Midpoint Circle rendering engine.",
    tags: ["Python Compiler", "Lexer / CFG", "Virtual FS", "Graphics"],
  },
  {
    group: "Cloud & Web",
    cat: "Cloud-Native · Kubernetes",
    title: "UniCloud LMS (Docker & k8s)",
    img: "assets/svc-cloud.jpg",
    text: "Horizontally scalable LMS built with React, Node.js, MongoDB, Docker resource limits, and Kubernetes orchestration (kubectl, YAML manifests, RBAC monitoring, AWS S3 / Firebase).",
    tags: ["Kubernetes", "kubectl", "Docker", "React / Node", "AWS S3"],
  },
  {
    group: "Cloud & Web",
    cat: "Full-Stack · Laravel & React",
    title: "Laravel Journaling & TaskFlow",
    img: "assets/svc-swe.jpg",
    text: "Full-stack journaling platform pairing a Laravel backend with a React interface, alongside TaskFlow workflow deployment and a PHP/MySQL Cybersecurity Incident Portal.",
    tags: ["Laravel", "React", "PHP / MySQL", "TaskFlow"],
  },
  {
    group: "Cloud & Web",
    cat: "Web Media · 3D Experience",
    title: "Netflix-Style App & Kwami Resonance",
    img: "assets/svc-cloud.jpg",
    text: "Local Netflix-style movie streaming web app with custom browsing UI, plus Miraculous: Kwami Resonance — an interactive 3D Next.js + Three.js Miracle Box deployed on Vercel.",
    tags: ["Media Streaming", "Next.js", "Three.js", "TypeScript"],
  },
  {
    group: "AI & Vision",
    cat: "Live CV · Local LLMs · FLUX",
    title: "Live Face Detection & Local AI Stack",
    img: "assets/svc-ai.jpg",
    text: "Real-time OpenCV IP-camera face detection and phone-filtering scripts, plus local LLM workflows (Ollama + LM Studio GUI), local FLUX image generation, and an AI-directed short film series.",
    tags: ["IP Cam OpenCV", "Ollama / LM Studio", "Local FLUX", "AI Video"],
  },
  {
    group: "Security & Systems",
    cat: "Native C++/Qt · Arch & Kali",
    title: "Linux Desktop Suite (Pulse · FrostyDM)",
    img: "assets/proj-pulse.png",
    text: "Native C++/Qt Quick Linux utilities — Frosty Download Manager (browser extensions + yt-dlp), Pulse task/systemd manager, HyprLook live editor, and ROG Aura Studio USB HID RGB controller.",
    tags: ["C++ / Qt", "Arch & Kali", "Hyprland IPC", "USB HID"],
  },
  {
    group: "Game Dev",
    cat: "UE5 · Unity 6 · Godot",
    title: "UE5, FREEZE Night Forest & Godot",
    img: "assets/svc-game.jpg",
    text: "Unreal Engine 5 custom assets with Windows-to-Mac packaging, Unity 6 3D survival & adventure titles (FREEZE, SkyJump, Frost Escape Room), and Godot gameplay scripting.",
    tags: ["Unreal Engine 5", "Unity 6", "Godot", "Cross-Platform"],
  },
  {
    group: "Game Dev",
    cat: "Physics · Arcade · Pixel Art",
    title: "Suika Clone, Portal 2D & RPG Maker",
    img: "assets/svc-game.jpg",
    text: "Physics-based Suika Game clone, Space Chicken arcade shooter, Python 2D portal teleportation mechanics, custom RPG Maker MV tilesets & sprite sheets, and a Spider-Man QML desktop pet.",
    tags: ["Suika Clone", "Python Portal", "RPG Maker MV", "QML Pet"],
  },
  {
    group: "Cloud & Web",
    cat: "Bots · Pipelines · Servers",
    title: "Discord DB Bot & Automation Pipelines",
    img: "assets/svc-swe.jpg",
    text: "Persistent database-backed Discord bot, Coral Booth technical pipeline, bulk Python/Batch subtitle & file automation, iOS video-to-audio shortcut, and dedicated Minecraft server ops.",
    tags: ["Discord Bot", "Database", "Automation", "Server Ops"],
  },
];

// Complete 45+ Project & Experience Archive from Project_Portfolio.pdf + local/GitHub builds
const ARCHIVE = [
  // AI, COMPUTER VISION & MACHINE LEARNING
  { cat: "AI & Vision", title: "Custom YOLO Object Detection & Dataset Pipeline", desc: "End-to-end YOLO training across local CUDA and Google Colab, dataset organization, Label Studio annotation (without Anaconda), export debugging, and OpenCV memory optimization." },
  { cat: "AI & Vision", title: "Aluminum Surface Defect Detection (OpenCV)", desc: "Image recognition pipeline built with OpenCV and aluminum defect datasets to detect industrial surface defects." },
  { cat: "AI & Vision", title: "CNN Model Training & Live Camera Integration", desc: "Trained a Convolutional Neural Network (CNN) model and wired it directly into a camera pipeline for real-time inference." },
  { cat: "AI & Vision", title: "OpenCV IP Camera Face Detection", desc: "Real-time face detection operating directly on live IP camera video streams using OpenCV." },
  { cat: "AI & Vision", title: "Phone Detection Filtering Script (Python)", desc: "Custom Python computer-vision filter script to identify and suppress phone detections cleanly." },
  { cat: "AI & Vision", title: "Pandas Image DataFrame Integration", desc: "Python data-processing workflow embedding and managing structured image data inside Pandas DataFrames." },
  { cat: "AI & Vision", title: "Local LLM Deployment (Ollama & LM Studio)", desc: "Configured local Large Language Model workflows serving LM Studio GGUF models through Ollama with a graphical interface." },
  { cat: "AI & Vision", title: "Local FLUX Image Generation Setup", desc: "Deployed and tuned the FLUX generative image model locally for high-resolution offline synthesis." },

  // EMBEDDED SYSTEMS, IOT & HARDWARE
  { cat: "Embedded & IoT", title: "Raspberry Pi Sign Language Translator", desc: "Designed and engineered a hardware-based sign language translation system powered by Raspberry Pi." },
  { cat: "Embedded & IoT", title: "AI Graduation Project with Hardware (Industrial Robot)", desc: "Integrated ML/YOLO/spectral vision software with LiDAR and physical robotic hardware for automated industrial pass/reject inspection." },
  { cat: "Embedded & IoT", title: "ESP32-CAM ChatGPT Integration", desc: "Connected an ESP32-CAM microcontroller module with ChatGPT for real-time AI-powered hardware interaction." },
  { cat: "Embedded & IoT", title: "ESP8266 Smart Trash Monitor (Firebase)", desc: "IoT waste-level monitoring device built on ESP8266 streaming live sensor levels into Firebase." },
  { cat: "Embedded & IoT", title: "ESP8266 Ultrasonic LED Controller (Firebase)", desc: "ESP8266 embedded build pairing an ultrasonic distance sensor, LED indicators, and real-time Firebase connectivity." },
  { cat: "Embedded & IoT", title: "ESP32 Calculator Mod", desc: "Modified and engineered a custom hardware calculator powered by an ESP32 microcontroller." },
  { cat: "Embedded & IoT", title: "Remote Raspberry Pi Mobile Control", desc: "Configured remote network control to operate and manage a Raspberry Pi directly from a smartphone." },
  { cat: "Embedded & IoT", title: "3D Printing & 3D Model Processing Workflow", desc: "End-to-end 3D printing preparation including mesh splitting and processing .glb / .stl 3D assets." },
  { cat: "Embedded & IoT", title: "ROG Aura Studio (USB HID Controller)", desc: "Armoury Crate-inspired RGB lighting controller for ASUS ROG Strix G15 hardware communicating over USB HID on Linux." },

  // CYBERSECURITY, DFIR, COMPILERS & SYSTEMS
  { cat: "Security & Systems", title: "Python Mini-SIEM", desc: "Lightweight SIEM engine in Python ingesting CIDDS-001, Apache, DNS C2, SSH brute-force and Sysmon process-injection logs." },
  { cat: "Security & Systems", title: "DFIR & Web Security Lab Environment", desc: "Configured Digital Forensics and Incident Response tools including Volatility, YARA, and Wireshark alongside Burp Suite." },
  { cat: "Security & Systems", title: "Security Vulnerability & SAML Research", desc: "Hands-on vulnerability research spanning Broken Access Control, SQL Injection, and SAML authentication workflows." },
  { cat: "Security & Systems", title: "ICS Network Segmentation & Cisco RIP Routing", desc: "Designed Industrial Control System (ICS) Purdue Model segmentation strategies and configured Cisco RIP routing protocols." },
  { cat: "Security & Systems", title: "SecureShop Hardened E-Commerce", desc: "Flask 3.1 + SQLite application enforcing 21/21 security controls, strict CSP, behavioral biometrics, and 62/62 passing attack tests." },
  { cat: "Security & Systems", title: "Cybersecurity Incident Management Portal", desc: "Role-based incident tracking web application (PHP, MySQL, Python) supporting admin, analyst, manager, and viewer workflows." },
  { cat: "Security & Systems", title: "Toy Compiler in Python (Lexer & CFG)", desc: "Implemented a custom toy compiler in Python featuring lexical analysis and Context-Free Grammar (CFG) output generation." },
  { cat: "Security & Systems", title: "Virtual File System with GUI", desc: "Extended a custom virtual file system implementation with an interactive graphical user interface." },
  { cat: "Security & Systems", title: "Midpoint Circle Algorithm Implementation", desc: "Implemented and debugged the classic Midpoint Circle computer-graphics rasterization algorithm." },
  { cat: "Security & Systems", title: "Arch Linux & Kali Linux Administration", desc: "Customized Arch environments (GRUB, custom boot splashes, Alacritty, Hyprland, VirtualBox) and Kali cross-OS drive mounting." },
  { cat: "Security & Systems", title: "FrostyDM, Pulse & HyprLook Native Apps", desc: "Built multi-segment C++/Qt download manager with browser extensions, Omarchy systemd task manager, and live Hyprland editor." },

  // FULL-STACK & WEB DEVELOPMENT
  { cat: "Full-Stack & Web", title: "Laravel & React Journaling Platform", desc: "Full-stack web journaling application pairing a Laravel backend API with a responsive React frontend." },
  { cat: "Full-Stack & Web", title: "UniCloud LMS (React, Node & Kubernetes)", desc: "Cloud-native university LMS with stateless JWT APIs, MongoDB, AWS S3 / Firebase storage, Docker, and k8s RBAC monitoring." },
  { cat: "Full-Stack & Web", title: "Local Netflix-Style Movie Streaming App", desc: "Local media streaming web application featuring a sleek Netflix-inspired browsing and playback interface." },
  { cat: "Full-Stack & Web", title: "TaskFlow Project", desc: "Configured and deployed the TaskFlow web application for structured task and workflow management." },
  { cat: "Full-Stack & Web", title: "Miraculous: Kwami Resonance (3D Web)", desc: "Interactive 3D Miracle Box and 21-Kwami experience built in Next.js, TypeScript, and Three.js, deployed on Vercel." },
  { cat: "Full-Stack & Web", title: "PHP Student Grade Manager", desc: "Server-side PHP system to store, calculate, and manage student grades cleanly." },
  { cat: "Full-Stack & Web", title: "Accessible Blog & CSS Typography Projects", desc: "Semantic, accessible HTML blog structures styled with advanced CSS selectors and refined typography." },
  { cat: "Full-Stack & Web", title: "Custom Dashboard & Web UI Prototyping", desc: "Planned and architected custom dashboard layouts and responsive web interfaces from visual references." },
  { cat: "Full-Stack & Web", title: "HTML Slide Deck Generator", desc: "Browser-based interactive presentation slide deck engine built directly with HTML and CSS." },

  // GAME DEVELOPMENT & INTERACTIVE MEDIA
  { cat: "Game Dev & 3D", title: "Unreal Engine 5 Assets & Cross-Platform Packaging", desc: "Created custom Unreal Engine 5 assets and configured packaging pipelines for cross-platform deployment (Windows to Mac)." },
  { cat: "Game Dev & 3D", title: "Unity 3D Development & Build Pipeline", desc: "Developed Unity 3D/6 games (FREEZE: Night Forest, SkyJump Adventure), AAA-style art concepts, and Windows build exports." },
  { cat: "Game Dev & 3D", title: "Frost Escape Room & Icy Game UI Design", desc: "Designed and developed an escape room game concept complete with a custom frost-themed interactive UI." },
  { cat: "Game Dev & 3D", title: "Godot Coin Collection System", desc: "Scripted interactive coin collection, pickup triggers, and live scoring mechanics in the Godot engine." },
  { cat: "Game Dev & 3D", title: "Suika Game Clone", desc: "Built a physics-based merging puzzle game clone inspired by Suika Game." },
  { cat: "Game Dev & 3D", title: "Space Chicken Game", desc: "Designed and programmed a fast-paced arcade-style Space Chicken shooter." },
  { cat: "Game Dev & 3D", title: "Python 2D Portal Game Mechanics", desc: "Implemented 2D portal teleportation and spatial physics mechanics in Python." },
  { cat: "Game Dev & 3D", title: "RPG Maker MV & Custom Pixel Art Production", desc: "Customized late-night city tilesets in RPG Maker MV and produced pixel-art characters, formal-suit sprite sheets, and AI game assets." },
  { cat: "Game Dev & 3D", title: "Post-Apocalyptic Racing Sequence Visualisation", desc: "Conceptualized and visualized a high-energy post-apocalyptic racing sequence for interactive media." },
  { cat: "Game Dev & 3D", title: "Spider-Man Virtual Desktop Pet", desc: "Chibi Spider-Man QML shell plugin swinging across Linux workspaces with comic-style bubbles." },

  // AUTOMATION, DEVOPS & GENERATIVE AI MEDIA
  { cat: "Automation & Media", title: "Docker & Kubernetes Container Management", desc: "Configured Docker container resource limits, YAML manifests, and Kubernetes pod operations via kubectl." },
  { cat: "Automation & Media", title: "Discord Bot with Database Integration", desc: "Built a custom Discord bot backed by a persistent database for stateful commands and server workflows." },
  { cat: "Automation & Media", title: "Coral Booth Pipeline", desc: "Developed and structured the Coral Booth technical processing pipeline." },
  { cat: "Automation & Media", title: "Python Subtitle Renamer & Batch Automation", desc: "Python and Windows batch scripts automating bulk subtitle renaming and file management tasks." },
  { cat: "Automation & Media", title: "iOS Video-to-Audio Automation Shortcut", desc: "Engineered a custom iPhone Shortcut workflow converting video files straight to audio on device." },
  { cat: "Automation & Media", title: "Minecraft Server Administration", desc: "Deployed, configured, and troubleshot a dedicated multiplayer Minecraft server environment." },
  { cat: "Automation & Media", title: "NASA Space Apps Challenge & Astra Impact Deck", desc: "Led team planning and concept engineering for NASA Space Apps alongside the Astra Impact presentation deck." },
  { cat: "Automation & Media", title: "AI-Generated Short Video & Cinema Series", desc: "Directed 10+ AI-animated cinematic shorts including Slow-Motion Reunion, Campfire Owl Shadows, Bee's Choice, Wolf Brotherhood, and Janet's Egyptian Forest Journey." },
];

// Asymmetric 6-card Bento Grid (Video 00:18-00:22)
const ARSENAL = [
  {
    idx: "01",
    name: "LINUX · ARCH & KALI",
    sub: "Cisco Linux · Hyprland · GRUB · systemd · VirtualBox",
    hero: true,
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6 8 56c8-5 15-7 24-7s16 2 24 7L32 6Z"/><path d="M25 41c2-5 5-8 7-11 2 3 5 6 7 11"/><circle cx="32" cy="45" r="3" fill="currentColor"/></svg>`,
  },
  {
    idx: "02",
    name: "AI · YOLO · OPENCV · FLUX",
    sub: "CNNs · Label Studio · Ollama · LM Studio · Pandas",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22V12h10M46 12h10v10M8 42v10h10M46 52h10V42"/><path d="M12 32s8-12 20-12 20 12 20 12-8 12-20 12-20-12-20-12Z"/><circle cx="32" cy="32" r="5" fill="currentColor"/></svg>`,
  },
  {
    idx: "03",
    name: "KUBERNETES · DOCKER · CLOUD",
    sub: "kubectl · YAML · AWS S3 · Firebase · Vercel · Bots",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 46h28a11 11 0 0 0 2-21.8A15 15 0 0 0 19.3 20 11 11 0 0 0 18 46Z"/><path d="M24 35h16M32 27v16"/></svg>`,
  },
  {
    idx: "04",
    name: "DFIR · SIEM · BURP · CCNA",
    sub: "Volatility · YARA · Wireshark · SAML · SQLi · OWASP",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 7 12 15v16c0 13.5 8.5 22.8 20 26 11.5-3.2 20-12.5 20-26V15L32 7Z"/><path d="m23 32 6 6 12-13"/></svg>`,
  },
  {
    idx: "05",
    name: "FULL-STACK · COMPILERS · GAMES",
    sub: "Laravel · React · C++/Qt · UE5 · Unity 6 · Godot",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 18 8 32 20 46"/><polyline points="44 18 56 32 44 46"/><line x1="36" y1="12" x2="28" y2="52"/></svg>`,
  },
  {
    idx: "06",
    name: "EMBEDDED · IOT · HARDWARE",
    sub: "Raspberry Pi · ESP32-CAM · ESP8266 · LiDAR · ICS",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><rect x="20" y="20" width="24" height="24" rx="4"/><path d="M26 20V10M38 20V10M26 54V44M38 54V44M20 26H10M20 38H10M54 26H44M54 38H44"/><circle cx="32" cy="32" r="4" fill="currentColor"/></svg>`,
  },
];

const VALUES = [
  {
    title: "Security by design",
    text: "Defense isn't an afterthought bolted on before submission. Threat models, DFIR visibility, and strict validation start at line one.",
  },
  {
    title: "Learn by shipping",
    text: "Theory only sticks when it survives real users, real packets, and real hardware. 45+ builds taught me far more than slides ever could.",
  },
  {
    title: "Own the whole stack",
    text: "From custom Python compilers and Linux daemons up to CUDA YOLO models, Kubernetes clusters, and Unreal/Unity engines.",
  },
  {
    title: "Honest engineering",
    text: "No hand-waving, no vulnerable shortcuts. Clear tests, clean architecture, and results I'm proud to put my name on.",
  },
  {
    title: "Craft meets speed",
    text: "Tools should feel effortless and sharp. Whether it's a Hyprland utility, a SIEM engine, or a Laravel app, polish matters.",
  },
  {
    title: "Built, not just sketched",
    text: "Ideas only count once they compile, pass every security check, and run smoothly in the real world.",
  },
];

const SKILL_MATRIX = [
  {
    cat: "Languages",
    items: ["C++", "Python", "C# / .NET", "TypeScript", "JavaScript", "PHP", "Java", "SQL", "Bash", "QML"],
  },
  {
    cat: "Cybersecurity, DFIR & Systems",
    items: ["Google Cybersecurity Cert", "Cisco CCNA", "Cisco Linux Cert", "Volatility (DFIR)", "YARA Rules", "Burp Suite", "Wireshark", "Mini-SIEM", "SAML / SQLi / BAC", "Toy Compiler (Lexer/CFG)", "Virtual File Systems", "Arch & Kali Linux"],
  },
  {
    cat: "AI, Computer Vision & GenAI",
    items: ["OpenCV", "YOLO (CUDA & Colab)", "CNN Training", "Label Studio", "Scikit-Learn", "Pandas", "Ollama & LM Studio", "Local FLUX Gen", "Spectral AI", "AI Video Direction"],
  },
  {
    cat: "Embedded, IoT & Hardware",
    items: ["Raspberry Pi", "ESP32 & ESP32-CAM", "ESP8266 + Firebase", "Ultrasonic Sensors", "LiDAR & Robotics", "ICS / Purdue SCADA", "Cisco RIP Routing", "USB HID Hardware", "3D Printing (.glb/.stl)"],
  },
  {
    cat: "Cloud, DevOps & Automation",
    items: ["Kubernetes (kubectl/k8s)", "Docker & Compose", "AWS S3", "Firebase", "Vercel & Render", "RBAC Monitoring", "Discord Bots (DB)", "Python/Batch Automation", "VirtualBox & VMs", "Minecraft Server Admin"],
  },
  {
    cat: "Full-Stack, Native & Game Dev",
    items: ["Laravel", "React & Next.js", "Flask & Node.js", "Qt / Qt Quick", "Unreal Engine 5", "Unity 6 / 3D", "Godot Engine", "RPG Maker MV", "Three.js / WebGL", "MySQL / MongoDB / SQLite"],
  },
];

// All shades of obsidian black & electric blue (zero red)
const THEMES = {
  night:    { bg: "#02040a", fg: "#edf3ff", accent: "#1d6bff", accent2: "#22d3ee" },
  abyss:    { bg: "#030714", fg: "#edf3ff", accent: "#3b82f6", accent2: "#38bdf8" },
  void:     { bg: "#000000", fg: "#edf3ff", accent: "#2563eb", accent2: "#38bdf8" },
  deep:     { bg: "#030a18", fg: "#e6f2ff", accent: "#38bdf8", accent2: "#1d6bff" },
  obsidian: { bg: "#04060d", fg: "#edf3ff", accent: "#1a5cff", accent2: "#60a5fa" },
  midnight: { bg: "#02050d", fg: "#edf3ff", accent: "#2563eb", accent2: "#22d3ee" },
  electric: { bg: "#1a5cff", fg: "#03050a", accent: "#03050a", accent2: "#03050a" },
};
// ================================================================

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const isTouch = matchMedia("(hover: none)").matches;
const mouse = { x: innerWidth / 2, y: innerHeight / 2, vx: 0, vy: 0 };
const params = new URLSearchParams(location.search);
const SHOT = params.has("shot");

if (SHOT) {
  const only = params.get("only");
  const onlyCSS = only
    ? `main > section:not(#${only}), footer#contact:not(#${only}), .marquee { display: none !important; } #${only} { padding-top: 5.5rem !important; min-height: 0 !important; } .h-pin { position: relative !important; height: auto !important; padding: 3rem 0 !important; } .h-wrap { height: auto !important; } .work-intro { padding: 4rem 6vw 2rem !important; }`
    : "";
  document.head.insertAdjacentHTML(
    "beforeend",
    `<style>*,*::before,*::after{transition:none!important;animation-duration:.01ms!important}html{scroll-behavior:auto!important}${onlyCSS}</style>`
  );
}

// ======================= BUILD DOM =======================
const tagHTML = (t) => `<div class="tags">${t.map((x) => `<span>${x}</span>`).join("")}</div>`;

// Split giant hero wordmark: MAHMOUD (white) + TAHA (electric blue)
const heroName = $("#hero-name");
const splitWord = (word, cls, baseDelay) =>
  `<span class="wpart ${cls}">${[...word]
    .map((c, i) => `<span class="ch"><span style="transition-delay:${(baseDelay + i * 0.045).toFixed(2)}s">${c}</span></span>`)
    .join("")}</span>`;
heroName.innerHTML = splitWord(FIRST_NAME, "first", 0.22) + splitWord(LAST_NAME, "second", 0.45);

// Split footer giant wordmark
const mega = $("#mega");
mega.innerHTML =
  `<span class="f-part">${[...FIRST_NAME].map((c, i) => `<span class="ch" style="transition-delay:${(i * 0.035).toFixed(2)}s">${c}</span>`).join("")}</span>` +
  `<span class="f-part">${[...LAST_NAME].map((c, i) => `<span class="ch" style="transition-delay:${(0.24 + i * 0.045).toFixed(2)}s">${c}</span>`).join("")}</span>`;

// Auto-fit edge-to-edge giant wordmarks (Hero & Footer) regardless of font width
function fitWordmarks() {
  if (innerWidth <= 820) {
    heroName.style.fontSize = "";
    mega.style.fontSize = "";
    return;
  }
  [heroName, mega].forEach((el) => {
    const parent = el.parentElement;
    if (!parent || !parent.clientWidth) return;
    el.style.fontSize = "100px";
    const cs = getComputedStyle(parent);
    const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const parts = [...el.children];
    const natural = parts.reduce((acc, p) => acc + p.getBoundingClientRect().width, 0);
    if (natural > 0) {
      const gap = Math.max(24, avail * 0.045);
      const size = clamp(((avail - gap) / natural) * 100, 56, 260);
      el.style.fontSize = size.toFixed(1) + "px";
    }
  });
}
addEventListener("resize", fitWordmarks);
addEventListener("load", fitWordmarks);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWordmarks);
fitWordmarks();

// Split animated section headings
$$(".split").forEach((el) => {
  el.innerHTML = el.innerHTML
    .split(/(\s+|<br\s*\/?>)/i)
    .map((tok) => {
      if (!tok || /^\s+$/.test(tok)) return " ";
      if (/^<br/i.test(tok)) return "<br />";
      return `<span class="w"><span>${tok}</span></span>`;
    })
    .join("");
});

// About word-by-word scroll illumination
const aboutText = $("#about-text");
aboutText.innerHTML = aboutText.textContent
  .trim()
  .split(/\s+/)
  .map((w) => `<span class="wd">${w} </span>`)
  .join("");
const aboutWords = $$(".wd", aboutText);

// Services / Capabilities Interactive List
const svcList = $("#services-list");
svcList.innerHTML = SERVICES.map(
  (s, i) => `<li class="svc-item" data-idx="${i}" data-cursor="view"><small>${s.num}</small><span>${s.title}</span></li>`
).join("");

// Projects track + filters
const hTrack = $("#h-track");
hTrack.innerHTML = PROJECTS.map(
  (p, i) => `
    <article class="proj" data-group="${p.group}" data-cursor="view">
      <div class="proj-media">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <span class="pnum">${String(i + 1).padStart(2, "0")}</span>
      </div>
      <div class="proj-body">
        <span class="cat">${p.cat}</span>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
        ${tagHTML(p.tags)}
      </div>
    </article>`
).join("");

const filterGroups = ["All", ...new Set(PROJECTS.map((p) => p.group))];
$("#filters").innerHTML = filterGroups
  .map((g, i) => `<button type="button" class="${i ? "" : "active"}" data-group="${g}" data-cursor="hover">${g}</button>`)
  .join("");

// Complete Tabbed Project Archive (all 55+ builds from Project_Portfolio.pdf + local/GitHub)
const archiveCats = [...new Set(ARCHIVE.map((a) => a.cat)), "All"];
const archiveGrid = $("#archive-grid");
const archiveTabs = $("#archive-tabs");

archiveGrid.innerHTML = ARCHIVE.map(
  (a, i) => `
    <article class="a-card" data-cat="${a.cat}">
      <div class="a-top"><span>${a.cat}</span><span class="a-num">#${String(i + 1).padStart(2, "0")}</span></div>
      <h4>${a.title}</h4>
      <p>${a.desc}</p>
    </article>`
).join("");

archiveTabs.innerHTML = archiveCats
  .map((c, i) => {
    const cnt = c === "All" ? ARCHIVE.length : ARCHIVE.filter((a) => a.cat === c).length;
    return `<button type="button" class="${i === 0 ? "active" : ""}" data-cat="${c}" data-cursor="hover">${c} (${cnt})</button>`;
  })
  .join("");

const filterArchive = (cat) => {
  $$("#archive-tabs button").forEach((b) => b.classList.toggle("active", b.dataset.cat === cat));
  $$(".a-card", archiveGrid).forEach((el) => el.classList.toggle("hide", cat !== "All" && el.dataset.cat !== cat));
};
archiveTabs.addEventListener("click", (e) => {
  const c = e.target.dataset.cat;
  if (c) filterArchive(c);
});
filterArchive(archiveCats[0]);

// Arsenal Bento Grid
$("#bento-grid").innerHTML = ARSENAL.map(
  (b) => `
    <article class="b-card ${b.hero ? "hero-tile" : ""}" data-cursor="view">
      <div class="b-top"><span class="b-name">${b.name}</span><span class="b-idx">${b.idx}</span></div>
      <div class="b-icon">${b.svg}</div>
      <p class="b-sub">${b.sub}</p>
    </article>`
).join("");

// Full Skill Matrix
$("#skill-matrix").innerHTML = SKILL_MATRIX.map(
  (g) => `
    <div class="m-col">
      <h4>${g.cat}</h4>
      <div class="m-pills">${g.items.map((x) => `<span>${x}</span>`).join("")}</div>
    </div>`
).join("");

// Values Table
$("#values-table").innerHTML = VALUES.map(
  (v) => `<div class="v-row"><h3>${v.title}</h3><p>${v.text}</p></div>`
).join("");

$("#year").textContent = new Date().getFullYear();

// Photo fallbacks
$$(".photo-wrap").forEach((w) => {
  const img = $("img", w);
  const miss = () => w.classList.add("missing");
  if (img && img.complete && !img.naturalWidth) miss();
  if (img) img.addEventListener("error", miss);
});

// Section Navigation Dots (all sections + footer)
const sections = $$("main > section, footer#contact");
$("#dots").innerHTML = sections
  .map((s) => `<a href="#${s.id}" data-cursor="hover"><span>${s.dataset.label}</span></a>`)
  .join("");
const dots = $$("#dots a");

// ======================= PRELOADER =======================
document.body.classList.add("loading");
(() => {
  const el = $("#loader-count"),
    bar = $(".loader-bar i");
  const start = performance.now(),
    dur = SHOT ? 0 : 1250;
  const tick = (t) => {
    const p = dur ? clamp((t - start) / dur, 0, 1) : 1;
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(e * 100)).padStart(3, "0");
    bar.style.width = e * 100 + "%";
    if (p < 1) return requestAnimationFrame(tick);
    if (SHOT) {
      $("#loader").style.display = "none";
      document.body.classList.remove("loading");
      document.body.classList.add("ready");
      throwBadge(1);
      return;
    }
    setTimeout(() => {
      $("#loader").classList.add("done");
      document.body.classList.remove("loading");
      document.body.classList.add("ready");
      // Wait for preloader curtain to uncover the hero portrait FIRST,
      // then whip-throw the lanyard in so you see the full throw & left-right swing!
      setTimeout(() => throwBadge(1), 820);
    }, 180);
  };
  requestAnimationFrame(tick);
})();

// ======================= FULLSCREEN MENU OVERLAY =======================
const menuBtn = $("#menu-toggle");
const menuOverlay = $("#menu-overlay");
const menuLinks = $$(".menu-links a");
menuLinks.forEach((a, i) => (a.style.transitionDelay = `${0.06 + i * 0.045}s`));

function setMenu(open) {
  menuOverlay.classList.toggle("open", open);
  menuOverlay.setAttribute("aria-hidden", String(!open));
  menuBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
}
menuBtn.addEventListener("click", () => setMenu(!menuOverlay.classList.contains("open")));
$(".menu-backdrop").addEventListener("click", () => setMenu(false));
menuLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));

// ======================= CURSOR & MAGNETICS =======================
const dot = $("#cursor-dot"),
  ring = $("#cursor-ring"),
  label = $("#cursor-label");
const ringPos = { x: mouse.x, y: mouse.y };

addEventListener("pointermove", (e) => {
  mouse.vx = e.clientX - mouse.x;
  mouse.vy = e.clientY - mouse.y;
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  document.documentElement.style.setProperty("--cx", mouse.x + "px");
  document.documentElement.style.setProperty("--cy", mouse.y + "px");
});

const CURSOR_LABELS = { drag: "THROW", view: "VIEW", open: "OPEN", inspect: "LOOK" };
document.addEventListener("pointerover", (e) => {
  const t = e.target.closest("[data-cursor]");
  const mode = t ? t.dataset.cursor : "";
  ring.className = mode;
  label.textContent = CURSOR_LABELS[mode] || "";
});

$$(".magnetic").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.34}px, ${(e.clientY - r.top - r.height / 2) * 0.42}px)`;
  });
  el.addEventListener("pointerleave", () => {
    el.style.transition = "transform .48s cubic-bezier(.2,.9,.2,1)";
    el.style.transform = "";
    setTimeout(() => (el.style.transition = ""), 480);
  });
});

// Project card radial spotlight
$$(".proj").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  });
});

// ======================= INTERACTIVE SERVICES LIST (VIDEO 00:11-00:17) =======================
const svcStage = $("#services-stage");
const svcItems = $$(".svc-item", svcList);
const svcBrackets = $("#svc-brackets");
const svcPreview = $("#svc-preview");
const svcPreviewImg = $("#svc-preview-img");
const svcPreviewLabel = $("#svc-preview-label");
const svcDesc = $("#svc-desc");
const svcTags = $("#svc-tags");
let activeSvc = -1;

function activateService(idx, showPreview = true) {
  const item = svcItems[idx];
  const data = SERVICES[idx];
  if (!item || !data) return;
  activeSvc = idx;
  svcItems.forEach((el, i) => el.classList.toggle("active", i === idx));

  const sr = svcStage.getBoundingClientRect();
  const ir = item.getBoundingClientRect();
  svcBrackets.style.transform = `translate(${ir.left - sr.left - 8}px, ${ir.top - sr.top - 4}px)`;
  svcBrackets.style.width = ir.width + 16 + "px";
  svcBrackets.style.height = ir.height + 8 + "px";
  svcBrackets.classList.add("show");

  svcDesc.textContent = data.desc;
  svcTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

  if (svcPreviewImg.getAttribute("src") !== data.img) {
    svcPreviewImg.style.opacity = "0.25";
    svcPreviewImg.src = data.img;
    requestAnimationFrame(() => (svcPreviewImg.style.opacity = "1"));
  }
  svcPreviewLabel.textContent = `${data.num} // ${data.title.toUpperCase()}`;
  const targetY = clamp(ir.top - sr.top - 50, 0, Math.max(20, sr.height - 295));
  svcPreview.style.setProperty("--py", targetY + "px");
  if (showPreview) svcPreview.classList.add("show");
}

svcItems.forEach((item, i) => {
  item.addEventListener("pointerenter", () => activateService(i, true));
  item.addEventListener("click", () => activateService(i, true));
});
svcStage.addEventListener("pointerleave", () => {
  if (SHOT) return;
  svcPreview.classList.remove("show");
});
addEventListener("resize", () => {
  if (activeSvc >= 0) activateService(activeSvc, svcPreview.classList.contains("show"));
});
requestAnimationFrame(() => activateService(1, SHOT));

// ======================= WORK FILTERS =======================
const hWrap = $("#h-wrap");
function sizeProjects() {
  const extra = hTrack.scrollWidth - innerWidth;
  hWrap.style.height = innerHeight + Math.max(0, extra) + "px";
}
$("#filters").addEventListener("click", (e) => {
  const g = e.target.dataset.group;
  if (!g) return;
  $$("#filters button").forEach((b) => b.classList.toggle("active", b === e.target));
  $$(".proj", hTrack).forEach((p) => p.classList.toggle("hide", g !== "All" && p.dataset.group !== g));
  sizeProjects();
  onScroll();
});

// ======================= REVEAL OBSERVERS =======================
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");
      if (el.dataset.count) {
        const n = +el.dataset.count,
          sfx = el.dataset.suffix || "",
          t0 = performance.now();
        const step = (t) => {
          const p = clamp((t - t0) / 1100, 0, 1);
          el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + sfx;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
      io.unobserve(el);
    }),
  { threshold: 0.18 }
);
$$(".split, .t-item, .v-row, .footer-wordmark-wrap, [data-count]").forEach((el, i) => {
  if (el.classList.contains("v-row")) el.style.transitionDelay = `${(i % 6) * 0.06}s`;
  io.observe(el);
});

// ======================= LIVE CLOCK =======================
const updateClocks = () => {
  const s = new Date().toLocaleTimeString([], { hour12: false }) + " EET";
  $("#clock").textContent = s;
  $("#menu-clock").textContent = s;
};
updateClocks();
setInterval(updateClocks, 1000);

// ======================= THROW-OVER-HOOK VERLET LANYARD (60Hz FIXED STEP) =======================
const hero = $("#hero");
const heroBackdrop = $("#hero-backdrop");
const portraitLens = $("#portrait-lens");
const cv = $("#rope"),
  ctx = cv.getContext("2d");
const badge = $("#badge"),
  badgeInner = $("#badge-inner"),
  holo = $("#holo");

const N = 18;
let SEG = 13.5,
  pts = [],
  anchor = { x: 0, y: -22 },
  dragging = false,
  dragOff = { x: 0, y: 0 },
  target = { x: 0, y: 0 },
  dragVel = { x: 0, y: 0 };
let HW = 0,
  HH = 0,
  angle = 0,
  angVel = 0,
  twist = 0,
  twistVel = 0,
  throwTicks = 0,
  throwDir = 1,
  started = false,
  heroVisible = true;

let lensHover = false;
const syncPortraitFocus = () => {
  const on = dragging || lensHover;
  hero.classList.toggle("portrait-focus", on);
  if (on) heroContent.style.opacity = "";
  else onScroll();
};
portraitLens.addEventListener("pointerenter", () => {
  lensHover = true;
  syncPortraitFocus();
});
portraitLens.addEventListener("pointerleave", () => {
  lensHover = false;
  syncPortraitFocus();
});

function sizeRope() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  HW = hero.clientWidth;
  HH = hero.clientHeight;
  cv.width = HW * dpr;
  cv.height = HH * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  anchor.x = HW < 820 ? HW * 0.72 : HW * 0.5;
  SEG = clamp((HH * 0.24) / (N - 1), 8, 16);
}

// Throws the lanyard into frame from high off-screen right/left like tossing it over a hook:
// catches on the strap, whips far across past center, spins in 3D, and swings left <-> right smoothly!
function throwBadge(dir = 1) {
  sizeRope();
  throwDir = dir;
  throwTicks = 0;
  const startAngle = dir * 1.95; // ~112deg from straight down (above top edge & to the side)
  pts = Array.from({ length: N }, (_, i) => {
    const frac = i / (N - 1);
    const r = SEG * i;
    const x = anchor.x + Math.sin(startAngle) * r;
    const y = anchor.y + Math.cos(startAngle) * r;
    // Initial whip toss velocity down & across
    const vx = -dir * 11.8 * frac;
    const vy = 6.2 * frac;
    return { x, y, px: x - vx, py: y - vy };
  });
  angle = -startAngle * 0.45;
  angVel = dir * 0.14;
  twist = -dir * 32;
  twistVel = dir * 16; // 3D spin & flash of holographic foil as it whips in
  badge.classList.add("live");
  started = true;
  if (SHOT) {
    const simFrames = params.has("t") ? Math.round(+params.get("t") * 60) : 520;
    for (let i = 0; i < simFrames; i++) stepRope();
    drawRope();
    placeBadge();
  }
}

$("#replay-throw").addEventListener("click", () => {
  throwDir = -throwDir; // alternates throwing from right and from left!
  throwBadge(throwDir);
});

addEventListener("resize", () => {
  if (started) {
    sizeRope();
    drawRope();
    placeBadge();
  }
});
new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting)).observe(hero);

const heroPt = (e) => {
  const r = hero.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
};

badge.addEventListener("pointerdown", (e) => {
  dragging = true;
  syncPortraitFocus();
  badge.setPointerCapture(e.pointerId);
  const p = heroPt(e),
    end = pts[N - 1];
  dragOff = { x: p.x - end.x, y: p.y - end.y };
  target = { x: end.x, y: end.y };
  dragVel = { x: 0, y: 0 };
});
badge.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const p = heroPt(e);
  const nx = p.x - dragOff.x,
    ny = p.y - dragOff.y;
  dragVel.x = lerp(dragVel.x, nx - target.x, 0.5);
  dragVel.y = lerp(dragVel.y, ny - target.y, 0.5);
  target = { x: nx, y: ny };
});
const endDrag = () => {
  if (!dragging) return;
  dragging = false;
  syncPortraitFocus();
  // Transfer real fling momentum into the badge & lower strap on release!
  const fx = clamp(dragVel.x * 0.95, -28, 28);
  const fy = clamp(dragVel.y * 0.95, -24, 24);
  for (let i = N - 5; i < N; i++) {
    const w = (i - (N - 6)) / 5;
    pts[i].px = pts[i].x - fx * w;
    pts[i].py = pts[i].y - fy * w;
  }
  twistVel += clamp(fx * 1.4, -22, 22);
};
badge.addEventListener("pointerup", endDrag);
badge.addEventListener("pointercancel", endDrag);

function stepRope() {
  throwTicks++;
  const G = 0.62,
    DAMP = 0.992,
    total = SEG * (N - 1);
  const r = hero.getBoundingClientRect();
  const mp = { x: mouse.x - r.left, y: mouse.y - r.top };

  // Subtle living ambient breeze once settled so it never looks frozen dead
  const ambient = throwTicks > 260 ? Math.sin(throwTicks * 0.032) * 0.018 : 0;

  for (let i = 1; i < N; i++) {
    const p = pts[i];
    let vx = (p.x - p.px) * DAMP,
      vy = (p.y - p.py) * DAMP;
    // Cursor wind sways strap when sweeping past it
    const d = Math.hypot(p.x - mp.x, p.y - mp.y);
    if (d < 92 && !dragging) {
      vx += mouse.vx * 0.055 * (1 - d / 92);
      vy += mouse.vy * 0.025 * (1 - d / 92);
    }
    p.px = p.x;
    p.py = p.y;
    p.x += vx + (i === N - 1 ? ambient : 0);
    p.y += vy + G * (i === N - 1 ? 2.4 : 1);
  }

  if (dragging) {
    const dx = target.x - anchor.x,
      dy = target.y - anchor.y,
      dist = Math.hypot(dx, dy),
      max = total * 1.15;
    const k = dist > max ? max / dist : 1;
    pts[N - 1].x = anchor.x + dx * k;
    pts[N - 1].y = anchor.y + dy * k;
  }

  // Slight elastic catch during the first 25 frames of the throw, then taut nylon strap
  const stiff = throwTicks < 25 ? 0.68 : 1.0;
  for (let it = 0; it < 20; it++) {
    pts[0].x = anchor.x;
    pts[0].y = anchor.y;
    for (let i = 0; i < N - 1; i++) {
      const a = pts[i],
        b = pts[i + 1],
        dx = b.x - a.x,
        dy = b.y - a.y,
        d = Math.hypot(dx, dy) || 0.001,
        diff = ((d - SEG) / d) * stiff;
      const wa = i === 0 ? 0 : 0.5,
        wb = i + 1 === N - 1 && dragging ? 0 : i === 0 ? 1 : 0.5;
      const s = wa + wb || 1;
      a.x += dx * diff * (wa / s);
      a.y += dy * diff * (wa / s);
      b.x -= dx * diff * (wb / s);
      b.y -= dy * diff * (wb / s);
    }
  }

  // Spring-damped 3D badge swing angle & Y-axis twist
  const a = pts[N - 2],
    b = pts[N - 1];
  const targetAng = Math.atan2(-(b.x - a.x), b.y - a.y);
  angVel += (targetAng - angle) * 0.22;
  angVel *= 0.82;
  angle += angVel;

  const vxEnd = b.x - b.px;
  twistVel += -twist * 0.065 + vxEnd * 0.32;
  twistVel *= 0.9;
  twist = clamp(twist + twistVel, -68, 68);
}

function drawRope() {
  ctx.clearRect(0, 0, HW, HH);
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < N - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2,
        my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    ctx.lineTo(pts[N - 1].x, pts[N - 1].y);
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(0,0,0,.72)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  path();
  ctx.strokeStyle = "#0a1d4d";
  ctx.lineWidth = 22;
  ctx.stroke();
  ctx.shadowColor = "transparent";

  path();
  ctx.strokeStyle = "#1a5cff";
  ctx.lineWidth = 17;
  ctx.stroke();

  // Printed white typography along the strap ("MAHMOUD · TAHA · CYBER")
  ctx.save();
  ctx.font = '700 8px "JetBrains Mono", monospace';
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const strapWords = ["MAHMOUD", "TAHA", "CYBER"];
  for (let i = 3; i < N - 2; i += 4) {
    const a = pts[i - 1],
      b = pts[i + 1];
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.save();
    ctx.translate(pts[i].x, pts[i].y);
    ctx.rotate(ang);
    ctx.fillText(strapWords[Math.floor(i / 4) % strapWords.length], 0, 0.5);
    ctx.restore();
  }
  ctx.restore();

  // Brushed metallic lanyard clasp
  const e = pts[N - 1];
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(-13, 0, 13, 0);
  g.addColorStop(0, "#475569");
  g.addColorStop(0.5, "#f1f5f9");
  g.addColorStop(1, "#475569");
  ctx.fillStyle = g;
  ctx.fillRect(-13, -7, 26, 17);
  ctx.fillStyle = "#030712";
  ctx.fillRect(-6, -1, 12, 4);
  ctx.restore();
}

function placeBadge() {
  const b = pts[N - 1];
  const vx = b.x - b.px,
    vy = b.y - b.py;
  const w = badge.offsetWidth || 226;
  badge.style.transform = `translate(${b.x - w / 2}px, ${b.y + 6}px) rotate(${angle}rad)`;
  badge.style.transformOrigin = `50% -6px`;
  badgeInner.style.transform = `rotateY(${clamp(twist, -58, 58)}deg) rotateX(${clamp(-vy * 1.4, -22, 22)}deg)`;
  holo.style.setProperty("--hx", 50 + clamp(vx * 5 + twist * 1.2 + angle * 75, -50, 50) + "%");
}

// ======================= SCROLL ENGINE =======================
const progressBar = $("#progress"),
  heroContent = $("#hero-content");
const hBar = $("#h-bar");
const tFill = $("#t-fill"),
  timeline = $("#timeline");
const mqTracks = $$(".mq-track");
const aboutPhoto = $(".about-photo");
let lastY = scrollY,
  velocity = 0,
  mqX = [0, 0],
  currentTheme = "";

mqTracks.forEach((t) => (t.innerHTML = t.innerHTML.repeat(4)));

addEventListener("resize", sizeProjects);
addEventListener("load", sizeProjects);
sizeProjects();

function applyTheme(name) {
  if (name === currentTheme) return;
  currentTheme = name;
  const t = THEMES[name] || THEMES.night,
    s = document.body.style;
  s.setProperty("--bg", t.bg);
  s.setProperty("--fg", t.fg);
  s.setProperty("--accent", t.accent);
  s.setProperty("--accent2", t.accent2);
  document.body.classList.toggle("on-blue", name === "electric");
}

function onScroll() {
  const y = scrollY,
    vh = innerHeight,
    max = Math.max(1, document.documentElement.scrollHeight - vh);
  progressBar.style.transform = `scaleX(${clamp(y / max, 0, 1)})`;

  sections.forEach((s, i) => {
    const r = s.getBoundingClientRect();
    const on = r.top <= vh * 0.52 && r.bottom > vh * 0.52;
    dots[i].classList.toggle("active", on);
    if (on) applyTheme(s.dataset.theme);
  });

  const hp = clamp(y / vh, 0, 1);
  heroContent.style.transform = `translateY(${hp * -110}px) scale(${1 - hp * 0.09})`;
  heroContent.style.filter = `blur(${hp * 7}px)`;
  heroContent.style.opacity = hero.classList.contains("portrait-focus") ? "" : String(1 - hp * 1.15);

  const ar = aboutText.getBoundingClientRect();
  const ap = SHOT ? 1 : clamp((vh * 0.88 - ar.top) / (ar.height + vh * 0.34), 0, 1);
  const lit = Math.floor(ap * aboutWords.length);
  aboutWords.forEach((w, i) => w.classList.toggle("on", i < lit));
  const pr = aboutPhoto.getBoundingClientRect();
  aboutPhoto.style.transform = `translateY(${SHOT ? 0 : clamp((pr.top + pr.height / 2 - vh / 2) * -0.04, -18, 12)}px)`;

  const wr = hWrap.getBoundingClientRect(),
    dist = Math.max(1, hWrap.offsetHeight - vh);
  const pp = clamp(-wr.top / dist, 0, 1);
  hTrack.style.transform = `translateX(${-pp * Math.max(0, hTrack.scrollWidth - innerWidth)}px)`;
  hBar.style.transform = `scaleX(${pp})`;

  const tr = timeline.getBoundingClientRect();
  tFill.style.transform = `scaleY(${SHOT ? 1 : clamp((vh * 0.72 - tr.top) / Math.max(1, tr.height), 0, 1)})`;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (SHOT) {
  const only = params.get("only");
  const focus = params.has("focus");
  const applyShot = () => {
    $$(".split, .t-item, .v-row, .footer-wordmark-wrap").forEach((el) => el.classList.add("in"));
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count + (el.dataset.suffix || "")));
    if (only) {
      const targetEl = document.getElementById(only);
      if (targetEl && targetEl.dataset.theme) applyTheme(targetEl.dataset.theme);
    }
    if (focus) hero.classList.add("portrait-focus");
    fitWordmarks();
    if (!only || only === "hero") throwBadge(1);
    activateService(1, true);
    onScroll();
    if (focus) heroContent.style.opacity = "";
  };
  addEventListener("load", () => setTimeout(applyShot, 120));
}

// ======================= MAIN ANIMATION LOOP (60Hz FIXED STEP PHYSICS) =======================
const heroChars = () => $$(".ch", heroName);
const megaChars = $$(".ch", mega);
const bgPan = { x: 0, y: 0 };
let lastFrame = performance.now(),
  physAcc = 0;
const STEP = 1 / 60;

function loop(now) {
  const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;
  const k = Math.min(1, dt * 60);

  // Custom cursor physics (frame-rate independent)
  dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
  ringPos.x = lerp(ringPos.x, mouse.x, 1 - Math.pow(0.84, k));
  ringPos.y = lerp(ringPos.y, mouse.y, 1 - Math.pow(0.84, k));
  ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
  mouse.vx *= Math.pow(0.85, k);
  mouse.vy *= Math.pow(0.85, k);

  // Scroll-velocity marquee (frame-rate independent)
  const dy = scrollY - lastY;
  lastY = scrollY;
  velocity = lerp(velocity, dy, 1 - Math.pow(0.9, k));
  mqTracks.forEach((t, i) => {
    const dir = i % 2 ? 1 : -1,
      w = t.scrollWidth / 4 || 1;
    mqX[i] += dir * (1.1 + Math.abs(velocity) * 0.55) * k;
    if (mqX[i] <= -w) mqX[i] += w;
    if (mqX[i] > 0) mqX[i] -= w;
    t.style.transform = `translateX(${mqX[i]}px) skewX(${clamp(-velocity * 0.35, -13, 13)}deg)`;
  });

  // Hero portrait parallax + interactive wordmark letters
  if (heroVisible && !isTouch) {
    const nx = (mouse.x / innerWidth - 0.5) * 2;
    const ny = (mouse.y / innerHeight - 0.5) * 2;
    bgPan.x = lerp(bgPan.x, nx * -16, 1 - Math.pow(0.94, k));
    bgPan.y = lerp(bgPan.y, ny * -10, 1 - Math.pow(0.94, k));
    heroBackdrop.style.transform = `translate(${bgPan.x}px, ${bgPan.y}px) scale(1.04)`;

    heroChars().forEach((c) => {
      const r = c.getBoundingClientRect(),
        cx = r.left + r.width / 2,
        cy = r.top + r.height / 2;
      const d = Math.hypot(mouse.x - cx, mouse.y - cy),
        f = clamp(1 - d / 240, 0, 1);
      c.style.transform = `translate(${(cx - mouse.x) * f * -0.06}px, ${-f * 22}px) scale(${1 + f * 0.08})`;
      c.classList.toggle("hot", f > 0.32);
    });
  }

  // Footer giant wordmark cursor interaction
  const mr = mega.getBoundingClientRect();
  if (mr.top < innerHeight && mr.bottom > 0 && !isTouch && $("#footer-reveal").classList.contains("in")) {
    megaChars.forEach((c) => {
      const r = c.getBoundingClientRect(),
        cx = r.left + r.width / 2,
        cy = r.top + r.height / 2;
      const d = Math.hypot(mouse.x - cx, mouse.y - cy),
        f = clamp(1 - d / 210, 0, 1);
      c.style.transform = `translate(${(cx - mouse.x) * f * 0.2}px, ${(cy - mouse.y) * f * 0.2}px) rotate(${(cx - mouse.x) * f * 0.04}deg)`;
    });
  }

  // Fixed 60Hz Verlet badge physics (identical speed on 60Hz, 144Hz, 165Hz & 300Hz screens!)
  if (started && heroVisible && !SHOT) {
    physAcc += dt;
    while (physAcc >= STEP) {
      stepRope();
      physAcc -= STEP;
    }
    drawRope();
    placeBadge();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ======================= CYBER TERMINAL EASTER EGG =======================
const term = $("#term"),
  tOut = $("#term-out"),
  tIn = $("#term-input");

const NEOFETCH = [
  "        /\\         mahmoud@arch",
  "       /  \\        ----------------",
  "      /\\   \\       Role: Cybersecurity & Multi-Domain Engineer",
  "     /      \\      Certs: Google Cybersecurity · Cisco CCNA · Cisco Linux",
  "    /   ,,   \\     OS: Arch Linux + Hyprland (Omarchy)",
  "   /   |  |  -\\    AI: OpenCV · YOLO CUDA · Spectral AI · Ollama",
  "  /_-''    ''-_\\   Cloud: Kubernetes · Docker · AWS · Vercel",
].join("\n");

const CMDS = {
  help: "commands: whoami, neofetch, certs, uni, skills, projects, stack, throw, contact, cv, sudo hire, clear, exit",
  whoami: `${NAME} — Cybersecurity, AI/OpenCV robotics, Cloud/Kubernetes, Linux & full-stack engineer`,
  certs: "• Google Cybersecurity Professional Certificate\n• Cisco CCNA\n• Cisco Linux Certificate",
  uni: "Elsewedy University of Technology (SUTech) — Polytechnic of Egypt · BSc Cybersecurity",
  neofetch: NEOFETCH,
  skills: SERVICES.map((s) => `${s.num}  ${s.title}`).join("\n"),
  projects: PROJECTS.map((p, i) => `${String(i + 1).padStart(2, "0")}  ${p.title}  [${p.cat}]`).join("\n"),
  stack: ARSENAL.map((a) => `${a.idx}  ${a.name}`).join("\n"),
  contact: "email:  mahmudaladl927@gmail.com\nphone:  +20 101 566 5456 (01015665456)\ngithub: https://github.com/Mahmoudtaha26",
  cv: "downloading resume.pdf ...",
  "sudo hire": "[sudo] password for recruiter: ********\n[+] Access granted. Mahmoud Taha added to your team.",
  "rm -rf /": "permission denied — Mini-SIEM + 21/21 security controls active.",
};

const printTerm = (s, c) => {
  tOut.insertAdjacentHTML("beforeend", `<div class="${c || ""}">${s}</div>`);
  tOut.scrollTop = tOut.scrollHeight;
};
printTerm("mahmoud_taha.sys ready. type <span class='c'>help</span>, <span class='c'>neofetch</span>, or <span class='c'>throw</span>");

const toggleTerm = (force) => {
  const open = typeof force === "boolean" ? force : !term.classList.contains("open");
  term.classList.toggle("open", open);
  document.body.classList.toggle("term-is-open", open);
  term.setAttribute("aria-hidden", String(!open));
  if (open) setTimeout(() => tIn.focus(), 120);
};
$("#term-toggle").addEventListener("click", () => toggleTerm());
$("#footer-term-btn").addEventListener("click", () => toggleTerm(true));
$("#term-close").addEventListener("click", () => toggleTerm(false));

addEventListener("keydown", (e) => {
  if (e.key === "`" && document.activeElement !== tIn) {
    e.preventDefault();
    toggleTerm();
  }
  if (e.key === "Escape") {
    toggleTerm(false);
    setMenu(false);
  }
});

tIn.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const v = tIn.value.trim();
  tIn.value = "";
  if (!v) return;
  printTerm("$ " + v, "c");
  if (v === "clear") return (tOut.innerHTML = "");
  if (v === "exit") return toggleTerm(false);
  if (v === "cv") {
    const a = document.createElement("a");
    a.href = "resume.pdf";
    a.download = "Mahmoud_Taha_CV.pdf";
    a.click();
  }
  if (v.toLowerCase() === "throw") {
    scrollTo({ top: 0, behavior: "smooth" });
    throwDir = -throwDir;
    setTimeout(() => throwBadge(throwDir), 220);
    return printTerm("[+] re-throwing lanyard badge...");
  }
  printTerm(CMDS[v.toLowerCase()] || `command not found: ${v} (try "help")`);
});
