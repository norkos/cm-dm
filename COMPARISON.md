# Unit Conversion Game - Application Comparison

This repository contains two implementations of a unit conversion matching game, each generated using a different AI assistant approach.

## 📚 Applications

### 1. [Cursor-Generated Application](./cursor-app/README.md)
**Location:** `cursor-app/`  

**Generated using:** Cursor AI Plan  
**Key Features:**
- Click-to-connect and drag-and-drop interaction modes
- Beginners and Advanced difficulty modes
- Celebration modal on completion
- Smooth animations and visual feedback
- 8 questions in Beginners mode, 9 in Advanced mode

**Quick Start:**
```bash
cd cursor-app
npm install
npm run dev
```

---

### 2. [ChatGPT-Generated Application](./chatgpt-app/README.md)
**Location:** `chatgpt-app/`  

**Generated using:** ChatGPT Plan  
**Key Features:**
- Click-to-connect interaction mode
- Easy and Hard difficulty levels
- Score-based feedback system
- Clear matches and check answers functionality
- 10 puzzles per round

**Quick Start:**
```bash
cd chatgpt-app
npm install
npm run dev
```

---

## 🎯 Comparison Overview

Both applications teach metric unit conversions (mm, cm, dm, m, km) through interactive matching games, but they differ in:

| Feature | Cursor App | ChatGPT App |
|---------|-----------|-------------|
| **Interaction** | Click + Drag & Drop | Click only |
| **Difficulty Modes** | Beginners / Advanced | Easy / Hard |
| **Questions per Round** | 8 (Beginners) / 9 (Advanced) | 10 |
| **Feedback Style** | Celebration modal | Score display |
| **Game Flow** | Auto-check on completion | Manual "Check Answers" button |
| **Architecture** | Component-based with utils | Game logic separated into `game/` folder |

## 🚀 Running Both Applications

### Option 1: Run Separately

**Run Cursor Application:**
```bash
cd cursor-app
npm install
npm run dev
# Opens on http://localhost:5173
```

**Run ChatGPT Application:**
```bash
cd chatgpt-app
npm install
npm run dev
# Opens on http://localhost:5173 (or next available port)
```

### Option 2: Run Both Simultaneously

Since both use Vite, you can run them on different ports:

**Terminal 1 - Cursor App:**
```bash
cd cursor-app
npm install
npm run dev -- --port 5173
```

**Terminal 2 - ChatGPT App:**
```bash
cd chatgpt-app
npm install
npm run dev -- --port 5174
```

## 📖 Detailed Documentation

- **Cursor App Documentation:** [cursor-app/README.md](./cursor-app/README.md)
- **ChatGPT App Documentation:** [chatgpt-app/README.md](./chatgpt-app/README.md)

## 🔗 GitHub Repository

This is a single repository containing both applications:
- **Repository:** [https://github.com/yourusername/cm-dm](https://github.com/yourusername/cm-dm)

> **Note:** Update the GitHub repository URL above with your actual repository link once you've created it on GitHub.

## 🛠️ Technology Stack

Both applications use:
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **SVG** - Dynamic line connections
- **CSS3** - Styling and animations

## 📝 Notes

- Both applications are fully client-side (no backend required)
- Both are designed for educational purposes
- Each can be built for production using `npm run build`
- Both support modern browsers (Chrome, Firefox, Safari, Edge)
