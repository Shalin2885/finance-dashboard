FinanceHub Dashboard
A modern, fully responsive personal finance management application built with React and Tailwind CSS. Track your income, expenses, financial goals, and gain insights with interactive charts and smart suggestions.

https://finance-dashboard-iota-virid.vercel.app/

📋 Table of Contents
Features

Tech Stack

Project Structure

Installation

Environment Setup

Available Scripts

Usage Guide

Component Documentation

State Management

Customization

Deployment

Troubleshooting

Browser Support

License

✨ Features
Core Features
Dashboard Overview – Total balance, income, expense summary cards with trend indicators

Interactive Charts – Line chart for balance trends, pie chart for spending breakdown, bar/line toggle for transactions overview

Transaction Management – Full CRUD operations with search, filter, sort, and export (CSV/JSON)

Role-Based Access – Admin (full control) and Viewer (read‑only) modes

Insights & Analytics – Highest spending category, monthly comparisons, smart saving tips

Financial Goals – Track progress toward savings targets with visual progress bars

Credit Card Management – Display card balances, limits, and daily spending limits

Advanced Features
Dark / Light Mode – Persistent theme preference stored in localStorage

Local Storage Persistence – All transactions and user preferences survive page refresh

Mock API Integration – Ready to connect to a real backend (json-server or fetch)

Export Functionality – Download transactions as CSV or JSON

Responsive Design – Optimized for desktop, tablet, and mobile devices

Smooth Animations – Hover effects, transitions, and loading states

Advanced Filtering – By category, type, date range, and search text

Role Switcher – Toggle between admin and viewer in the header

🛠 Tech Stack
Category Technology
Frontend React 18 (functional components + hooks)
Styling Tailwind CSS 3 (utility‑first + custom components)
Charts Recharts 2 (line, bar, pie, area charts)
Icons Lucide React
Routing React Router DOM 6
Date Handling date-fns
State Management Context API + useReducer
HTTP Client Native fetch (mock API ready for json-server)
Build Tool Create React App (react‑scripts)
📁 Project Structure
text
finance-dashboard/
├── public/
│ ├── index.html
│ └── favicon.ico
├── src/
│ ├── assets/ # images, icons (if any)
│ ├── components/
│ │ ├── Charts/
│ │ │ ├── BalanceTrend.jsx
│ │ │ ├── SpendingBreakdown.jsx
│ │ │ └── TransactionsOverviewChart.jsx
│ │ ├── Sidebar.jsx
│ │ ├── DashboardHeader.jsx
│ │ ├── SummaryCard.jsx
│ │ ├── TransactionList.jsx
│ │ ├── RoleSwitcher.jsx
│ │ ├── Insights.jsx
│ │ ├── DarkModeToggle.jsx
│ │ ├── ExportButton.jsx
│ │ ├── FinancialGoals.jsx
│ │ └── CardsSection.jsx
│ ├── context/
│ │ └── AppContext.jsx # Global state (transactions, role, theme, filters)
│ ├── hooks/
│ │ ├── useLocalStorage.js
│ │ ├── useMockAPI.js
│ │ ├── useDarkMode.js
│ │ └── useSearch.js
│ ├── pages/
│ │ ├── Dashboard.jsx
│ │ ├── Transactions.jsx
│ │ ├── InsightsPage.jsx
│ │ └── Settings.jsx
│ ├── data/
│ │ └── mockTransactions.js
│ ├── utils/
│ │ ├── exportUtils.js
│ │ ├── filterUtils.js
│ │ └── chartUtils.js
│ ├── styles/
│ │ ├── globals.css
│ │ └── theme.css
│ ├── App.jsx
│ └── index.js
├── .env
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
🚀 Installation
Prerequisites
Node.js (v16 or later)

npm or yarn

Steps
Clone the repository

bash
git clone https://github.com/yourusername/finance-dashboard.git
cd finance-dashboard
Install dependencies

bash
npm install

# or

yarn install
Start the development server

bash
npm start

# or

yarn start
Open your browser
Navigate to http://localhost:3000

🌍 Environment Setup
Create a .env file in the root directory (optional, for future API integration):

env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_MOCK_DATA=true
📜 Available Scripts
Command Description
npm start Runs the app in development mode
npm run build Builds the app for production to build/
npm test Launches the test runner (if tests added)
npm run eject Ejects from Create React App (not reversible)
📖 Usage Guide
Role Switcher
Admin – Can add, edit, and delete transactions.

Viewer – Read‑only access (all edit controls are hidden).

Toggle the role using the button group in the header (Admin/Viewer).

Adding a Transaction
Go to the Transactions page.

Click the + Add Transaction button (visible only to Admin).

Fill in description, amount, category, type, and date.

Submit – the new transaction appears immediately.

Exporting Data
Click the Export button (top right).

Choose CSV or JSON format – the file will download automatically.

Dark Mode
Click the sun/moon icon in the header to toggle themes.

Your preference is saved in localStorage.

Filtering & Sorting
Search – Type any keyword to filter transactions by description or category.

Category / Type dropdowns – Refine the list.

Date range – Use the filter panel to select start and end dates.

Sort – Click any table header to sort by date, description, category, or amount.

Financial Goals
View your progress on the Dashboard.

Goals are currently static examples – you can modify them in src/pages/Dashboard.jsx.

🧩 Component Documentation
DashboardHeader
Displays the page title, search bar, role switcher, notifications, settings, help, and user profile.
Props:

onMenuClick – function to toggle the sidebar on mobile.

stats – object with totalBalance, monthlyIncome, monthlyExpenses, savingsRate.

role – current role ("admin" or "viewer").

onRoleChange – callback to change role.

showActions – boolean to hide right‑side actions (used on Dashboard page).

onSearch – callback that returns the search query.

Sidebar
Responsive navigation sidebar with collapsible desktop mode.
Props:

isCollapsed – boolean from App state.

onCollapsedChange – function to update collapsed state.

TransactionsOverviewChart
Interactive line/area chart showing earnings vs spending.
Features:

Toggle buttons to show/hide each dataset.

Switch between line and area chart types.

Custom tooltip with month details.

Peak earning/spending indicators.

TransactionList
Table of transactions with search, filters, sorting, and delete actions (admin only).
Uses the useSearch hook internally.

RoleSwitcher & DarkModeToggle
Standalone components used in the header to manage role and theme.

🗃 State Management (Context API)
The AppContext provides the following state and dispatchers:

jsx
{
transactions: [], // all transactions
filteredTransactions: [], // after applying filters
role: 'admin', // 'admin' | 'viewer'
theme: 'light', // 'light' | 'dark'
filters: { search, category, type, startDate, endDate },
sortBy: { field, order }
}
Available actions:

SET_TRANSACTIONS, SET_FILTERED_TRANSACTIONS

SET_ROLE, SET_THEME

SET_FILTERS, SET_SORT_BY

ADD_TRANSACTION, UPDATE_TRANSACTION, DELETE_TRANSACTION

All data is automatically persisted to localStorage.

🎨 Customization
Changing Colors
Edit the Tailwind configuration or the CSS variables in src/styles/globals.css:

css
:root {
--color-primary-500: #3b82f6;
/_ ... _/
}
Adding New Pages
Create a new component in src/pages/.

Add a route in App.jsx.

The sidebar will automatically include it if you add the item to navItems in Sidebar.jsx.

Modifying Mock Data
Edit src/data/mockTransactions.js. The structure of a transaction:

js
{
id: 1,
date: '2024-01-15',
description: 'Salary Deposit',
amount: 5000,
category: 'Income',
type: 'income' // 'income' or 'expense'
}
Connecting to a Real API
Uncomment the fetch calls in useMockAPI.js.

Update the REACT_APP_API_URL in .env.

Replace the mock methods with actual fetch/axios requests.

🚢 Deployment
Build for Production
bash
npm run build
The build/ folder contains optimized static files.

Deploy to Vercel
bash
npm install -g vercel
vercel
Deploy to Netlify
Drag and drop the build/ folder to Netlify’s dashboard.

Deploy to GitHub Pages
bash
npm install --save gh-pages
Add to package.json:

json
"homepage": "https://yourusername.github.io/finance-dashboard"
Then:

bash
npm run build
npm run deploy
🔧 Troubleshooting
'react-scripts' is not recognized
Run npm install again to install all dependencies.

Blank page after build
Check that the homepage field in package.json is correct for your deployment path.

Charts not displaying
Ensure recharts is installed: npm install recharts.

Dark mode not persisting
Check that useDarkMode.js correctly reads/writes to localStorage and that the dark class is applied to the html element.

Sidebar doesn’t collapse on desktop
The collapse state is stored in localStorage under sidebarCollapsed. Clear it if needed.

🌐 Browser Support
Browser Version
Chrome Latest
Firefox Latest
Safari Latest
Edge Latest
Mobile (iOS/Android) Latest
📄 License
MIT © [Your Name] – Free for personal and commercial use.

Made with ❤️ using React and Tailwind CSS
<img width="1919" height="867" alt="image" src="https://github.com/user-attachments/assets/137205a1-bac8-42db-9534-d45893776504" />

https://finance-dashboard-iota-virid.vercel.app/

