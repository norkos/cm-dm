# Quick Start Guide

This guide will help you run both unit conversion game applications.

## Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

## Running the Applications

### Application 1: Cursor-Generated (cursor-app)

```bash
# Navigate to the Cursor application directory
cd cursor-app

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev
```

The application will open at `http://localhost:5173`

### Application 2: ChatGPT-Generated (chatgpt-app)

```bash
# Navigate to the ChatGPT application directory
cd chatgpt-app

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev
```

The application will open at `http://localhost:5173` (or the next available port)

## Running Both Simultaneously

To run both applications at the same time, use different ports:

**Terminal 1 - Cursor App:**
```bash
cd cursor-app
npm run dev -- --port 5173
```

**Terminal 2 - ChatGPT App:**
```bash
cd chatgpt-app
npm run dev -- --port 5174
```

Then access:
- Cursor app: http://localhost:5173
- ChatGPT app: http://localhost:5174

## Building for Production

Both applications can be built for production:

```bash
# For Cursor app
cd cursor-app
npm run build

# For ChatGPT app
cd chatgpt-app
npm run build
```

The built files will be in the `dist` directory of each application.

## More Information

- **Main README:** [README.md](./README.md)
- **Comparison:** [COMPARISON.md](./COMPARISON.md)
- **Cursor App Docs:** [cursor-app/README.md](./cursor-app/README.md)
- **ChatGPT App Docs:** [chatgpt-app/README.md](./chatgpt-app/README.md)
