<h1 align="center">
  <br>
  ADHICODE
  <br>
</h1>

<h4 align="center">A modern, lightweight code editor with built-in AI assistance</h4>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#installation">Installation</a> •
  <a href="#development">Development</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#contributing">Contributing</a> •
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Built_with-Tauri_2-orange?style=for-the-badge&logo=tauri" alt="Tauri">
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-purple?style=for-the-badge" alt="Platform">
</p>

<br>

## About

**ADHICODE** is a next-generation code editor built on [Tauri](https://tauri.app/) with Rust performance and integrated AI assistance. It delivers the full VS Code experience with significantly lower memory usage and built-in AI features that help you code faster.

### Why ADHICODE?

| Feature | ADHICODE | VS Code |
|---------|----------|---------|
| Memory Usage | < 200MB | ~800MB |
| Startup Time | Instant | Slow |
| Built-in AI | Yes | No (requires extension) |
| Bundle Size | ~15MB | ~350MB |
| Native Feel | Yes | Electron-based |
| Cross-Platform | Yes | Yes |

---

## Features

### Core Editor
- Monaco editor with syntax highlighting and IntelliSense
- File explorer with create, rename, delete operations
- Integrated terminal with full PTY support
- Git integration — status, diff, commit, branch, push/pull
- Multiple built-in themes including ADHICODE Dark
- Native OS menus
- Extension support via Open VSX
- File watching and full-text search

### AI-Powered Features
- **AI Chat Panel** — Ask questions about your code
- **Code Completion** — AI-assisted code suggestions
- **Code Explanation** — Select code and get explanations
- **Bug Detection** — Identify potential issues
- **Refactoring** — AI-powered code improvements
- **Command Generation** — Natural language to code

### Performance
- Rust-backed file operations
- Parallel search indexing
- Lazy-loaded components
- SQLite storage for fast access

---

## Screenshots

<p align="center">
  <img src="./docs/assets/preview.jpg" alt="ADHICODE Editor" width="800">
</p>

---

## Installation

### Download (Coming Soon)

Pre-built binaries will be available for:
- **Windows**: `.msi` installer
- **macOS**: `.dmg` or `.app` bundle
- **Linux**: `.deb`, `.rpm`, or `.AppImage`

### Build from Source

#### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Rust](https://www.rust-lang.org/tools/install) (stable)
- System dependencies (Linux only):
  ```bash
  sudo apt-get install -y libwebkit2gtk-4.1-dev libgtk-3-dev libsoup-3.0-dev
  ```

#### Build Steps

```bash
# Clone the repository
git clone https://github.com/your-username/ADHICODE.git
cd ADHICODE

# Install dependencies
npm install

# Setup extensions (optional, full VS Code extensions)
npm run setup:full

# Build frontend
NODE_OPTIONS="--max-old-space-size=12288" npm run build

# Build desktop app
npx tauri build
```

The built application will be in `src-tauri/target/release/`.

---

## Development

### Run in Development Mode

```bash
# Install dependencies
npm install

# Start dev server
npx tauri dev
```

This will:
1. Start the Vite dev server with hot reload
2. Compile the Rust backend
3. Launch the application

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server only |
| `npm run build` | Build frontend for production |
| `npm run lint` | Lint TypeScript files |
| `npm run format` | Format code with Prettier |
| `npm run rust:check` | Check Rust compilation |
| `npm run rust:clippy` | Run Rust linter |
| `npx tauri dev` | Run full app in dev mode |
| `npx tauri build` | Build desktop application |

---

## Architecture

ADHICODE is built on [SideX](https://github.com/Sidenai/sidex), which maps VS Code's Electron architecture onto Tauri:

```
ADHICODE/
├── src/                        # TypeScript workbench (from VS Code)
│   └── vs/
│       ├── base/               # Core utilities
│       ├── platform/           # Platform services & DI
│       ├── editor/             # Monaco editor
│       └── workbench/          # IDE shell & features
│           └── contrib/
│               └── aiChat/     # NEW: AI Chat panel
├── src-tauri/                  # Rust backend
│   └── src/
│       ├── commands/           # fs, terminal, git, search
│       ├── lib.rs              # App setup & commands
│       └── main.rs             # Entry point
├── crates/                     # Rust crates
│   ├── sidex-db/              # Database
│   ├── sidex-git/             # Git operations
│   ├── sidex-terminal/        # Terminal PTY
│   └── ...                    # Other modules
└── public/                     # Static assets
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | TypeScript, Vite 6, Monaco Editor |
| **Terminal** | xterm.js + WebGL renderer |
| **Syntax** | vscode-textmate, vscode-oniguruma (WASM) |
| **Backend** | Rust, Tauri 2 |
| **AI (Local)** | Ollama integration |
| **AI (Cloud)** | OpenAI, Anthropic APIs |
| **Terminal PTY** | portable-pty (Rust) |
| **File Watcher** | notify crate |
| **Search** | dashmap + rayon + regex |
| **Storage** | SQLite via rusqlite |
| **Extensions** | Open VSX registry |

---

## Keybindings

| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| Command Palette | `Ctrl+Shift+P` | `Cmd+Shift+P` |
| Quick Open | `Ctrl+P` | `Cmd+P` |
| Toggle AI Chat | `Ctrl+K Ctrl+I` | `Cmd+K Cmd+I` |
| Find in Files | `Ctrl+Shift+F` | `Cmd+Shift+F` |
| Toggle Terminal | `` Ctrl+` `` | `` Cmd+` `` |
| Save | `Ctrl+S` | `Cmd+S` |
| Open Settings | `Ctrl+,` | `Cmd+,` |

---

## AI Features

### Using the AI Chat

1. Open the AI Chat panel:
   - Menu: View > AI Chat
   - Keyboard: `Ctrl+K Ctrl+I` (or `Cmd+K Cmd+I` on macOS)

2. Available commands:
   - `@code` — Reference selected code
   - `@explain` — Explain code functionality
   - `@fix` — Suggest bug fixes
   - `@refactor` — Refactoring suggestions

### AI Backend Configuration

ADHICODE supports multiple AI providers:

**Local (Ollama):**
```json
{
  "ai.provider": "ollama",
  "ai.model": "codellama",
  "ai.endpoint": "http://localhost:11434"
}
```

**Cloud (OpenAI):**
```json
{
  "ai.provider": "openai",
  "ai.model": "gpt-4",
  "ai.apiKey": "your-api-key"
}
```

---

## Contributing

We welcome contributions! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## Roadmap

- [x] Core editor functionality
- [x] File explorer
- [x] Integrated terminal
- [x] Git integration
- [x] AI Chat panel
- [x] Custom themes
- [ ] Full AI code completion
- [ ] Extension host support
- [ ] Debugger integration
- [ ] Remote development
- [ ] Web version (vscode.dev style)
- [ ] Plugin marketplace

---

## Acknowledgments

- [VS Code](https://github.com/microsoft/vscode) — The original editor
- [SideX](https://github.com/Sidenai/sidex) — Tauri-based VS Code port
- [Tauri](https://tauri.app/) — Build smaller, faster apps
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) — Code editor component

---

## Support

- **Issues**: [GitHub Issues](https://github.com/your-username/ADHICODE/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/ADHICODE/discussions)

---

## License

MIT License - see [LICENSE](./LICENSE) for details.

---

<p align="center">
  Made with ❤️ by the ADHICODE team
</p>