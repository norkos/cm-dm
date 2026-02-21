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

## 🧪 Automated Testing

The project includes an automated testing agent located in `testing-agent-chatgtp/` that can play and test the game automatically.

### Testing Agent Features

- ✅ Tests Beginners mode (8 questions)
- ✅ Tests Advanced mode (9 questions)
- ✅ Tests New Game button functionality
- ✅ Tests drag and drop interactions
- ✅ Validates question/answer matching
- ✅ Checks game completion modal
- ✅ Generates test reports

### Running Tests

1. Make sure the game is running on `http://localhost:5173/`:
   ```bash
   cd cursor-app
   npm run dev
   ```

2. Navigate to the testing agent directory:
   ```bash
   cd testing-agent-chatgtp
   ```

3. Install testing dependencies:
   ```bash
   npm install
   ```

4. Run all tests:
   ```bash
   npm test
   ```

5. Or test specific modes:
   ```bash
   npm run test:beginners  # Test only Beginners mode
   npm run test:advanced   # Test only Advanced mode
   npm run test:all        # Run all tests
   ```

The testing agent uses Playwright to automate browser interactions and will:
- Open a browser window (visible by default for debugging)
- Automatically interact with the game UI
- Test matching functionality
- Print detailed test results

For more information, see `testing-agent-chatgtp/README.md`.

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
