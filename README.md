<div align="center">

![CypherCore Banner](C:/Users/tusha/.gemini/antigravity/brain/dcec1cb6-101d-4cad-bbad-04a4a9bf428e/cyphercore_github_banner_1767858004334.png)

# 🌌 CypherCore
### The Next-Generation C# World of Warcraft Emulator

[![Build status](https://ci.appveyor.com/api/projects/status/ge4hjp1h1d28q25j?svg=true)](https://ci.appveyor.com/project/hondacrx/cyphercore)
[![.NET 8.0](https://img.shields.io/badge/.NET-8.0-512bd4?logo=dotnet)](https://dotnet.microsoft.com/)
[![Docker Ready](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](README.docker.md)
[![License: GPL-2.0](https://img.shields.io/badge/License-GPLv2-blue.svg)](https://opensource.org/licenses/GPL-2.0)

**Precision. Stability. Performance.** CypherCore is a flagship server project for World of Warcraft (11.2.5), engineered from the ground up in C# to provide an elite, scalable platform for modern emulation.

[**Quick Start**](#-quick-start-docker) | [**Architecture**](#-system-architecture) | [**Workflow**](#-n8n-automation-workflow) | [**Dashboard**](#-management-dashboard)

</div>

---

## 💎 Features

- **🚀 High-Performance Core**: Written in .NET 8.0 with asynchronous multi-threading.
- **🛡️ Secure Auth**: BNet-compatible authentication with Battle.net integration.
- **📊 Admin Console**: Premium Next.js dashboard for real-time monitoring and management.
- **🐳 Docker Native**: Full orchestration with automated database setup and persistence.
- **🤖 Intelligence Layer**: Integrated n8n workflows for advanced server automation and notifications.

---

## 🏗️ System Architecture

![Logic Node](C:/Users/tusha/.gemini/antigravity/brain/dcec1cb6-101d-4cad-bbad-04a4a9bf428e/cyphercore_logic_node_1767858026956.png)

CypherCore utilizes a decoupled, polyglot architecture to ensure maximum uptime and horizontal scalability.

```mermaid
graph TD
    User([Game Client]) -->|Port 1119| BNet[BNet Server]
    User -->|Port 8085| World[World Server]
    
    subgraph Data Layer
        DB[(MariaDB 10.6+)]
        Redis[(Redis Cache)]
    end
    
    subgraph Admin & Automation
        Dash[Next.js Dashboard]
        n8n[n8n Workflow Engine]
    end
    
    BNet --> DB
    World --> DB
    Dash -->|REST| BNet
    n8n -->|Webhooks| Dash
    n8n -->|Discord/Slack| Admin([Admin Team])
    
    style BNet fill:#7c3aed,stroke:#fff,color:#fff
    style World fill:#0891b2,stroke:#fff,color:#fff
    style DB fill:#171717,stroke:#fff,color:#fff
    style Dash fill:#d946ef,stroke:#fff,color:#fff
    style n8n fill:#ff6d5a,stroke:#fff,color:#fff
```

### Core Components:
1.  **BNetServer**: Handles authentication, realm lists, and Battle.net services.
2.  **WorldServer**: The engine of the world, processing movement, combat, and game logic.
3.  **MariaDB**: Centralized high-speed storage for characters, world data, and accounts.
4.  **Admin Console**: A professional web interface for server operators.

---

## 📂 Project Structure

```bash
CypherCore/
├── Source/                   # Core Server Source Code
│   ├── BNetServer/           # Authentication & Battle.net Logic
│   │   ├── Managers/         # Session & User Management
│   │   ├── Networking/       # Protocol Implementation
│   │   └── REST/             # Management APIs
│   └── WorldServer/          # World Engine & Game Logic
│       ├── Game/             # Loot, Combat, Quests, Spells
│       ├── Scripts/          # Boss AI and Custom Event Scripts
│       └── World/            # Map & Grid Management
├── dashboard/                # Next.js Management Console (Admin UI)
├── sql/                      # Database Schemas & Initial Data
│   ├── base/                 # Full structural SQL files
│   └── updates/              # Incremental DB patches
├── docker-compose.yml        # Infrastructure Orchestration
└── Dockerfile.bnet/world     # Multi-stage optimized build instructions
```

---

## 🔄 n8n Automation Workflow

![Automation Flow](C:/Users/tusha/.gemini/antigravity/brain/dcec1cb6-101d-4cad-bbad-04a4a9bf428e/cyphercore_automation_flow_1767858047063.png)

We leverage **n8n** to automate critical administrative tasks, reducing manual overhead and improving server response times.

- **🔔 Live Server Monitoring**: Sends instant Discord alerts if heartbeats are missed.
- **🛡️ Player Anti-Fraud**: Automated verification flows for new accounts.
- **💎 Automated Events**: Scheduled world events (holidays, double XP) triggered via n8n.
- **📦 Backup Orchestration**: Nightly database snapshots sent to secure cloud storage.

---

## 🚀 Quick Start (Docker)

Launch the entire stack with a single command:

```bash
docker-compose up -d --build
```

**What happens next?**
1.  **MariaDB** initializes the `auth`, `characters`, `world`, and `hotfixes` databases.
2.  **BNetServer** & **WorldServer** build and connect to the database.
3.  **Dashboard** starts on [http://localhost:3000](http://localhost:3000).

> [!IMPORTANT]
> Ensure your `/Data` directory contains the extracted `dbc`, `maps`, `mmaps`, and `vmaps` from your client before starting the World Server.

---

## 🤝 Contributing

We welcome contributions from the community! Whether you're fixing a bug, adding a new boss script, or improving the dashboard, your help is appreciated.

1.  Fork the repo.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

## ⚖️ Legal Disclaimer

Blizzard, Battle.net, World of Warcraft, and all associated logos are trademarks of Blizzard Entertainment. This project is **not** affiliated with Blizzard Entertainment. It is for educational purposes only.

---

<div align="center">
Built with ❤️ by the CypherCore Team.
</div>
