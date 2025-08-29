# Student Budget Burndown

A web application for college students to visualize their semester budget and track monthly expenses over time.

## Overview

This tool helps students plan their finances by showing how their initial grant money or savings will be depleted throughout the semester based on recurring monthly expenses. The interactive line chart provides a clear visual representation of budget burndown, making it easy to spot if funds will run out before the semester ends.

## Features

- **Budget Input**: Set your starting balance and define the number of months to budget for
- **Expense Tracking**: Input monthly costs for rent, insurance, gym, food, gas, and miscellaneous expenses
- **Visual Burndown Chart**: Interactive line graph showing month-by-month balance changes
- **Persistent Data**: Automatically saves your inputs using browser localStorage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatically adapts to your system's color scheme preference
- **Real-time Updates**: Chart refreshes instantly as you modify any values
- **Budget Warnings**: Alerts you if your funds will be depleted before the budget period ends

## Tech Stack

- **Vite** - Build tool and dev server
- **Vanilla JavaScript** - Core application logic
- **Chart.js** - Data visualization
- **HTML5 & CSS3** - Structure and styling
- **localStorage API** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js v20.19+ or v22.12+
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd budget-burndown
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Usage

1. **Enter Starting Balance**: Input your total available funds for the semester
2. **Set Budget Period**: Choose how many months you need to budget for (1-12)
3. **Add Monthly Expenses**: Fill in your recurring monthly costs for each category
4. **View Burndown**: The chart automatically updates to show your projected balance over time
5. **Monitor Warnings**: If your budget runs negative, you'll see a warning message

Your data is automatically saved in your browser, so you can close and reopen the app without losing your inputs.

## Project Structure

```
budget-burndown/
├── index.html          # Main HTML file with form structure
├── src/
│   ├── main.js        # Application logic and Chart.js integration
│   └── style.css      # Responsive styles and theme
├── package.json       # Project dependencies
└── vite.config.js     # Vite configuration
```

## Browser Support

Works on all modern browsers that support ES6+ JavaScript:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.