# XLChess Assessment

A modern, responsive recreation and enhancement of the XLChess landing page hero section built as part of the Stage 2 Full-Stack Web Developer technical assessment.

**Live Demo:** [https://YOUR-VERCEL-LINK.vercel.app](https://xlchess-assessment-by-salonigupta.vercel.app)

**GitHub Repository:** https://github.com/SaloniGupta6/xlchess-assessment

---

## Overview

This project follows **Option 2 – Improve** from the assessment.

Instead of creating an exact copy of the existing XLChess homepage, I used it as a foundation and introduced several UI, UX, and interactive improvements while maintaining a clean and scalable architecture.

The focus was on creating a polished user experience with reusable React components, smooth animations, responsive layouts, and interactive chess functionality.

---

# Features

### Hero Section

- Modern responsive hero layout
- Animated floating chess background
- Interactive animated chess board
- Mouse parallax effects
- Smooth entrance animations
- Gradient lighting and glassmorphism styling

### Live Chess

- Play against a simple AI
- Move validation using chess.js
- AI move generation
- Captured pieces display
- Player clocks
- Move history
- Board flip
- Reset game
- Last move highlighting
- Check detection
- Opening recognition
- Game over modal
- Move, capture, check, and game-over sound effects

### Chess Puzzles

- Puzzle cards
- Difficulty levels
- Interactive puzzle board
- Puzzle selection
- Puzzle descriptions
- Smooth navigation between puzzle list and puzzle board

### Contact Section

- Responsive contact section
- Call-to-action buttons
- Modern layout

### Footer

- Responsive footer
- Social media links
- Back to Top functionality
- Quick navigation

---

# Technologies Used

### Frontend

- React 19
- Vite
- Tailwind CSS
- Framer Motion

### Chess

- chess.js
- react-chessboard
- js-chess-engine

### Icons

- React Icons

### Deployment

- Vercel

---

# Project Structure

```
src
│
├── assets
│   ├── pieces
│   └── sounds
│
├── components
│   ├── background
│   ├── chess
│   ├── contact
│   ├── features
│   ├── footer
│   ├── hero
│   ├── navbar
│   └── puzzles
│
├── data
│
├── hooks
│
├── utils
│
├── App.jsx
└── main.jsx
```

The application is divided into reusable feature-based components to improve maintainability and scalability.

---

# Installation

Clone the repository

```bash
git clone https://github.com/SaloniGupta6/xlchess-assessment.git
```

Navigate into the project

```bash
cd xlchess-assessment
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Create production build

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# Design Decisions

I chose **Option 2 (Improve)** rather than recreating the existing website exactly.

Key improvements include:

- Better visual hierarchy
- Modern glassmorphism design
- Animated background effects
- Responsive layouts
- Interactive chess board
- Live chess gameplay
- Puzzle section
- Improved footer
- Enhanced user engagement through animations and sound effects
- Reusable component architecture for easier maintenance

---

# Engineering Decisions

Several engineering decisions were made to improve maintainability:

- Reusable UI components
- Separation of presentation and logic
- Feature-based folder structure
- Independent chess utilities
- Custom hooks for animation
- Minimal prop drilling
- Responsive-first design
- Component-level state management

---

# Assumptions

- The project focuses primarily on the landing page experience rather than implementing a complete chess platform.
- The AI opponent is intentionally lightweight to keep gameplay responsive.
- Puzzle mode demonstrates interaction rather than supporting a full puzzle database.
- Authentication and backend services are outside the scope of this assessment.

---

# Trade-offs

To complete the assessment within the available timeframe, several trade-offs were made.

- Used a lightweight AI instead of Stockfish integration.
- Puzzle system uses predefined positions rather than a dynamic API.
- Contact section is static and does not submit data.
- Opening recognition is based on common openings.
- Sounds are implemented using local assets for simplicity.

These decisions helped maintain performance while demonstrating the required frontend engineering skills.

---

# Performance Considerations

- Component-based rendering
- Lightweight animations using Framer Motion
- Optimized SVG chess pieces
- Local audio assets
- Responsive images
- Efficient React state updates
- Minimal unnecessary re-renders

---

# Accessibility

The project includes several accessibility improvements.

- Semantic HTML
- Keyboard-friendly buttons
- Descriptive headings
- Adequate color contrast
- Responsive typography
- Accessible navigation links

---

# Future Improvements

Given additional time, I would further enhance the project by implementing:

- Stronger chess AI using Stockfish WebAssembly
- Legal move hints on the live board
- Complete puzzle engine with automatic validation
- User authentication
- Game history storage
- Online multiplayer
- User profiles
- Leaderboards
- Theme customization
- Dark/light mode
- PGN export and import
- Advanced board analysis
- Chess opening explorer
- Performance optimization using memoization where beneficial
- Unit and integration testing

---

# Deployment

The application is deployed using **Vercel**.

Live URL:

[https://YOUR-VERCEL-LINK.vercel.app](https://xlchess-assessment-by-salonigupta.vercel.app)

---

# Author

**Saloni Gupta**

GitHub:
https://github.com/SaloniGupta6
