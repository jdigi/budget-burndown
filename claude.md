# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Student Budget Burndown App - A browser-based tool that allows college students to visualize how their semester grant money and other income will be depleted over time due to recurring expenses like rent, insurance, food, and fun.

## Development Commands

Once the project is initialized with Vite:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

### Technology Stack
- **Build Tool**: Vite
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Charting**: Chart.js (via CDN)
- **Styling**: Responsive CSS with mobile-first approach

### Key Components

The application follows a simple client-side architecture:

1. **Data Input Layer**: HTML forms for collecting budget parameters (starting balance, monthly expenses)
2. **Calculation Engine**: JavaScript logic to compute month-by-month budget burndown
3. **Visualization Layer**: Chart.js integration for rendering interactive line charts
4. **State Management**: Local storage for persisting user inputs between sessions

### Core Features

- User inputs:
  - Starting balance (e.g., $4970)
  - Monthly expenses: rent, insurance, gym, food, gas, miscellaneous
  - Budget period (default: 6 months)
- Responsive line chart with highlighted data points
- Mobile-optimized canvas rendering
- Clean modern UI with good UX patterns

## Important Implementation Notes

- Chart.js is loaded via CDN to minimize bundle size
- The app should be fully responsive with breakpoints for mobile/tablet/desktop
- All financial calculations should handle edge cases (negative balances, zero expenses)
- Chart should dynamically update when user modifies input values
- Input validation for all financial fields
- Main application logic resides in `index.html` as specified
