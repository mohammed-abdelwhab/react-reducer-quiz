# React Quiz Application

A production-ready React application built to demonstrate advanced state architecture, clean component design, and deterministic state management using the useReducer hook. Instead of relying on scattered, fragile useState declarations, this project consolidates multi-layered asynchronous workflows, runtime score metrics, and complex chronological boundaries into a single source of truth.

---

## Why This Project Matters

Most foundational React applications suffer from state synchronization bugs, unnecessary re-renders, and brittle conditional rendering. This project serves as a portfolio piece showcasing production-level engineering decisions designed to solve these exact problems:

- **Eliminated Fragmented State Management:** Replaced chaotic, interdependent hooks with a centralized state engine, preventing race conditions between UI interactions and internal state values.
- **Deterministic UI Logic:** Created predictable state transitions for the entire application lifecycle (loading, error, ready, active, finished).
- **Solves the Falsy Index Bug:** Architected defensive rendering boundaries to safely process number indexing (such as array index 0) which native JavaScript rules evaluate as falsy.

---

## Core Technical Skills Demonstrated

### Advanced React Architecture & State Management

- **State Machine Implementation:** Utilized useReducer to orchestrate complex global states, abstracting complex data-updating procedures out of UI components and placing them squarely inside pure reducer functions.
- **Atomic Action Dispatches:** Consolidated complex events (like scoring calculations, tracking local high scores, and indexing pointer changes) into distinct, trackable action payloads.

### Performance & UI Optimization

- **Optimistic Value Calculations:** Derived instant UI progress metrics inline via bitwise-adjacent arithmetic conversions (`value={currentQuestion - 1 + Number(answerIndex !== null)}`) to ensure fluid layout tracking without waiting for state re-evaluation cycles.
- **Declarative Side-Effects:** Managed background processes smoothly by coupling useEffect execution paths with clear, standalone cleanup environments (clearInterval) to prevent memory leaks and unhandled callback executions.

### Production Engineering Practices

- **Cross-Browser Element Styling:** Rebuilt native layout structures by overriding default web browser styling layers using specific cross-browser selectors, supporting WebKit, Blink, and Gecko engines uniformly.
- **Decoupled Server Architecture:** Refactored runtime retrieval logic from dynamic HTTP mock engines to localized standalone asset deployments (`public/questions.json`), optimizing asset pipelines for immediate production deployment on Vercel/Netlify.

---

## Application State Blueprint

The application's logic is driven by a centralized state contract. UI components remain entirely dumb, simply emitting actions while the reducer determines the exact mutation pathway:

| Action Dispatch | Purpose             | State Impact                                                                                             |
| :-------------- | :------------------ | :------------------------------------------------------------------------------------------------------- |
| `status`        | Phase control       | Progresses the app smoothly through `loading`, `error`, `ready`, `active`, and `finished`.               |
| `questions`     | Data Hydration      | Injects fetched question repositories cleanly into the active state layer.                               |
| `newAnswer`     | Real-time Valuation | Evaluates accuracy, updates active running score, and calculates updated high-score values instantly.    |
| `nextQuestion`  | Node Traversal      | Updates question pointers, purges old answers to avoid lingering styles, and flags test termination.     |
| `counter`       | Chronological Decay | Handles minute/second countdown variables synchronously while safely arresting negative rollover values. |
| `reset`         | State Flashing      | Flushes score performance vectors completely while retaining persisted user high scores.                 |

---

## Local Setup Instructions

Ensure you have Node.js (version 16 or higher) installed on your system.

1. Clone the repository:

```bash
git clone [https://github.com/yourusername/react-reducer-quiz.git](https://github.com/yourusername/react-quiz.git)
cd react-quiz
```
