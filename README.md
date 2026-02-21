# Unit Conversion Game - Dual Implementation

This repository contains **two different implementations** of a unit conversion matching game, each generated using a different AI assistant approach. Both applications teach metric unit conversions (mm, cm, dm, m, km) through interactive matching games.

## 🎮 Applications

### 1. Cursor-Generated Application
**📁 Directory:** [`cursor-app/`](./cursor-app/)  
**📖 Documentation:** [cursor-app/README.md](./cursor-app/README.md)

**Generated using:** Cursor AI Plan  
**Quick Start:**
```bash
cd cursor-app
npm install
npm run dev
```

**Key Features:**
- ✅ Click-to-connect and drag-and-drop interaction
- ✅ Beginners and Advanced difficulty modes
- ✅ Celebration modal on completion
- ✅ 8-9 questions per game

---

### 2. ChatGPT-Generated Application
**📁 Directory:** [`chatgpt-app/`](./chatgpt-app/)  
**📖 Documentation:** [chatgpt-app/README.md](./chatgpt-app/README.md)

**Generated using:** ChatGPT Plan  
**Quick Start:**
```bash
cd chatgpt-app
npm install
npm run dev
```

**Key Features:**
- ✅ Click-to-connect interaction
- ✅ Easy and Hard difficulty levels
- ✅ Score-based feedback system
- ✅ 10 puzzles per round

---

## 🚀 Running the Applications

Both applications can be run independently. Each uses Vite as the build tool and will start on `http://localhost:5173` (or the next available port).

### Run Cursor Application
```bash
cd cursor-app
npm install
npm run dev
```

### Run ChatGPT Application
```bash
cd chatgpt-app
npm install
npm run dev
```

### Run Both Simultaneously

You can run both applications at the same time on different ports:

**Terminal 1:**
```bash
cd cursor-app
npm install
npm run dev -- --port 5173
```

**Terminal 2:**
```bash
cd chatgpt-app
npm install
npm run dev -- --port 5174
```

## 📊 Comparison

For a detailed comparison of both implementations, see: [COMPARISON.md](./COMPARISON.md)

## 🔗 GitHub Repository

This is a single GitHub repository containing both applications:
- **Repository:** [https://github.com/yourusername/cm-dm](https://github.com/yourusername/cm-dm)

> **Note:** Update the GitHub repository URL above with your actual repository link once you've created it on GitHub.

### Setting Up This Repository

To initialize this repository:

```bash
# In the cm-dm directory (root of this repo)
git init
git add .
git commit -m "Initial commit: Dual implementation of unit conversion game"
# Create repository on GitHub, then:
git remote add origin https://github.com/yourusername/cm-dm.git
git push -u origin main
```

## 🛠️ Technology Stack

Both applications are built with:
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **SVG** - Dynamic line connections
- **CSS3** - Styling and animations

## 📝 Requirements

- Node.js (v16 or higher)
- npm or yarn

## 📚 Documentation

- **Cursor App:** [cursor-app/README.md](./cursor-app/README.md)
- **ChatGPT App:** [chatgpt-app/README.md](./chatgpt-app/README.md)
- **Comparison:** [COMPARISON.md](./COMPARISON.md)
- **Quick Start:** [QUICK_START.md](./QUICK_START.md)
