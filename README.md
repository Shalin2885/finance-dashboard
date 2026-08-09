# 💰 FinanceHub Dashboard

A modern, responsive, and interactive **personal finance management dashboard** built with **React 18 and Tailwind CSS**.

FinanceHub allows users to monitor their financial activity through an intuitive dashboard where they can manage transactions, analyze income and expenses, track financial goals, monitor credit cards, visualize spending patterns, and generate useful financial insights.

The application is designed with a reusable component architecture, centralized state management, persistent local storage, responsive UI, interactive charts, role-based UI controls, and export functionality.

---
<img width="1917" height="871" alt="image" src="https://github.com/user-attachments/assets/79c94113-6023-47f1-a02a-dc23f8f03586" />


## 🌐 Live Demo

🚀 **Live Application:**  
https://finance-dashboard-iota-virid.vercel.app/

---

## 📌 Project Overview

Managing personal finances often requires switching between multiple applications for tracking expenses, monitoring savings, reviewing transactions, and understanding spending patterns.

FinanceHub brings these activities together into a single dashboard.

The application provides:

- Financial summary cards
- Income and expense tracking
- Transaction management
- Spending analytics
- Interactive charts
- Financial goal tracking
- Credit card information
- Search and filtering
- Data sorting
- CSV and JSON export
- Admin and Viewer roles
- Dark and Light themes
- Local data persistence
- Responsive design

The project follows a modular React architecture so that individual features can be maintained and extended independently.

---

# 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Application Workflow](#-application-workflow)
- [Dashboard](#-dashboard)
- [Transaction Management](#-transaction-management)
- [Analytics and Insights](#-analytics-and-insights)
- [Financial Goals](#-financial-goals)
- [Credit Card Management](#-credit-card-management)
- [Role-Based Access](#-role-based-access)
- [Dark Mode](#-dark-mode)
- [Data Persistence](#-data-persistence)
- [Data Export](#-data-export)
- [Filtering and Sorting](#-filtering-and-sorting)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [State Management](#-state-management)
- [Component Documentation](#-component-documentation)
- [Hooks](#-hooks)
- [Utility Functions](#-utility-functions)
- [Data Model](#-data-model)
- [Installation](#-installation)
- [Environment Setup](#-environment-setup)
- [Available Scripts](#-available-scripts)
- [Usage Guide](#-usage-guide)
- [API Integration](#-api-integration)
- [Performance Considerations](#-performance-considerations)
- [Responsive Design](#-responsive-design)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Browser Support](#-browser-support)
- [Future Improvements](#-future-improvements)
- [Learning Outcomes](#-learning-outcomes)
- [License](#-license)
- [Author](#-author)

---

# ✨ Features

## 📊 Dashboard Overview

The dashboard provides a quick overview of the user's financial situation.

It includes:

- Total balance
- Monthly income
- Monthly expenses
- Savings rate
- Balance trends
- Spending breakdown
- Transaction overview
- Financial goals
- Credit card information
- Financial insights

Summary cards provide important information at a glance and make it easier to understand financial performance.

---

# 📈 Interactive Charts

FinanceHub uses **Recharts** to provide interactive data visualizations.

### Balance Trend

Displays how the account balance changes over time.

### Spending Breakdown

A pie chart provides a category-wise breakdown of expenses.

Example categories:

```text
Food
Shopping
Transportation
Entertainment
Bills
Healthcare
Other
Transaction Overview

The transaction overview chart compares:

Income
Expenses
Monthly financial activity

Users can switch between different visualization styles.

Supported chart types include:

Line Chart
Area Chart
Bar Chart
Pie Chart

Charts include custom tooltips and responsive sizing.

💳 Transaction Management

FinanceHub provides complete transaction management functionality.

Supported Operations
Create

Admins can create new transactions.

Transaction information includes:

Description
Amount
Category
Type
Date
Read

Users can view all available transactions in a structured table.

Update

Admins can modify existing transactions.

Delete

Admins can delete transactions.

Transaction Example
{
  id: 1,
  date: "2024-01-15",
  description: "Salary Deposit",
  amount: 5000,
  category: "Income",
  type: "income"
}

Expense example:

{
  id: 2,
  date: "2024-01-17",
  description: "Grocery Shopping",
  amount: 250,
  category: "Food",
  type: "expense"
}
🔎 Filtering and Sorting

The transaction system supports multiple filtering options.

Search

Users can search transactions using:

Description
Category
Keywords

Example:

Search: "food"

The application returns matching transactions.

Category Filtering

Users can filter transactions by category.

Example:

Food
Shopping
Bills
Entertainment
Transportation
Income
Type Filtering

Transactions can be filtered by:

Income
Expense
Date Range Filtering

Users can specify:

Start Date
End Date

to view transactions within a particular period.

Sorting

Transactions can be sorted by:

Date
Description
Category
Amount

Sorting supports:

Ascending
Descending
💡 Analytics and Insights

FinanceHub provides financial insights based on transaction data.

Examples include:

Highest spending category
Monthly income comparison
Monthly expense comparison
Spending trends
Savings rate
Smart saving suggestions

The goal is to convert raw transaction data into information that is easier for users to understand.

🎯 Financial Goals

Users can track progress toward savings goals.

Each goal contains:

Goal name
Target amount
Current amount
Progress percentage

Example:

Emergency Fund

Target:  ₹100,000
Saved:   ₹65,000

Progress: 65%

Progress bars provide a visual representation of the user's progress.

Note: Current financial goals are represented using example/static data and can be extended to support dynamic CRUD operations.

💳 Credit Card Management

The dashboard includes a section for displaying credit card information.

It can display:

Card balance
Credit limit
Available limit
Daily spending limit
Spending information

This section can later be connected to a real financial API.

🔐 Role-Based Access

FinanceHub provides two application roles.

👨‍💻 Admin

Admins have full access to transaction operations.

They can:

Add transactions
Edit transactions
Delete transactions
View financial information
Export data
👀 Viewer

Viewers have read-only access.

They can:

View dashboard
View transactions
View charts
View insights

Modification controls are hidden for Viewer users.

Role Flow
                 FinanceHub
                     |
              Current Role
              /           \
          Admin           Viewer
            |                |
       Full Access       Read Only
            |
     Add / Edit / Delete

Important: The current role switcher is a frontend demonstration of role-based UI behavior. Production applications should enforce authorization on the backend as well.

🌙 Dark / Light Mode

FinanceHub supports both:

☀️ Light Mode
🌙 Dark Mode

The selected theme is persisted using localStorage.

Therefore, when the user refreshes the page, the selected theme can be restored.

💾 Data Persistence

The application uses browser localStorage for persistence.

This allows important application state to survive page refreshes.

Persisted information can include:

Transactions
User role
Theme preference
Filters
User preferences

Example:

localStorage.setItem(
  "transactions",
  JSON.stringify(transactions)
);

When the application loads:

const transactions = JSON.parse(
  localStorage.getItem("transactions")
);
📥 Data Export

FinanceHub allows users to export transaction data.

Supported formats:

CSV

Useful for:

Excel
Google Sheets
Data analysis
JSON

Useful for:

Developers
APIs
Data migration
Application integration

Example exported data:

[
  {
    "id": 1,
    "description": "Salary",
    "amount": 5000,
    "type": "income"
  },
  {
    "id": 2,
    "description": "Groceries",
    "amount": 250,
    "type": "expense"
  }
]
🔄 Application Workflow

The overall application flow can be represented as:

                User
                 |
                 ↓
        React Application
                 |
        ┌────────┴────────┐
        ↓                 ↓
    Dashboard        Transactions
        |                 |
        ↓                 ↓
   Analytics         CRUD Operations
        |                 |
        └────────┬────────┘
                 ↓
           Global State
                 |
          Context + Reducer
                 |
                 ↓
            localStorage
🧠 Architecture

FinanceHub follows a component-based React architecture.

                App.jsx
                   |
          React Router
                   |
       ┌───────────┼───────────┐
       ↓           ↓           ↓
   Dashboard  Transactions  Insights
       |           |           |
       └───────────┼───────────┘
                   ↓
              AppContext
                   |
              useReducer
                   |
        ┌──────────┴──────────┐
        ↓                     ↓
   Application State     localStorage

This architecture separates:

UI
State management
Business logic
Utilities
Data
Reusable hooks
🛠 Tech Stack
Category	Technology
Frontend	React 18
Styling	Tailwind CSS 3
Charts	Recharts 2
Icons	Lucide React
Routing	React Router DOM 6
Date Handling	date-fns
State Management	Context API + useReducer
HTTP Client	Native Fetch API
Build Tool	Create React App
Deployment	Vercel
Persistence	Browser localStorage
⚛️ React

React is used to build the application's user interface.

The project uses:

Functional components
React Hooks
Context API
useReducer
Component composition
Conditional rendering
🎨 Tailwind CSS

Tailwind CSS is used for responsive styling.

Benefits include:

Utility-first styling
Responsive breakpoints
Consistent spacing
Reusable design patterns
Dark mode support
Faster UI development
📊 Recharts

Recharts is used for financial data visualization.

Charts include:

Line charts
Bar charts
Pie charts
Area charts
🧭 React Router

React Router is used for page navigation.

Example pages:

/dashboard
/transactions
/insights
/settings
🗃 State Management

The project uses:

Context API
      +
useReducer

for global state management.

This avoids passing application-wide state through many levels of component props.

📦 Global State

The application state contains information such as:

{
  transactions: [],
  filteredTransactions: [],

  role: "admin",

  theme: "light",

  filters: {
    search: "",
    category: "",
    type: "",
    startDate: "",
    endDate: ""
  },

  sortBy: {
    field: "date",
    order: "desc"
  }
}
🔁 Reducer Actions

The reducer supports actions such as:

SET_TRANSACTIONS

SET_FILTERED_TRANSACTIONS

SET_ROLE

SET_THEME

SET_FILTERS

SET_SORT_BY

ADD_TRANSACTION

UPDATE_TRANSACTION

DELETE_TRANSACTION
🔄 State Update Flow

For example, when an admin adds a transaction:

User clicks Add Transaction
          ↓
Form submitted
          ↓
ADD_TRANSACTION dispatched
          ↓
Reducer receives action
          ↓
Transactions state updated
          ↓
Filtered data recalculated
          ↓
Components re-render
          ↓
Charts update
          ↓
Transaction list updates
📁 Project Structure
finance-dashboard/
│
├── public/
│   ├── index.html
│   └── favicon.ico
│
├── src/
│   │
│   ├── assets/
│   │   └── images and icons
│   │
│   ├── components/
│   │   │
│   │   ├── Charts/
│   │   │   ├── BalanceTrend.jsx
│   │   │   ├── SpendingBreakdown.jsx
│   │   │   └── TransactionsOverviewChart.jsx
│   │   │
│   │   ├── Sidebar.jsx
│   │   ├── DashboardHeader.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── TransactionList.jsx
│   │   ├── RoleSwitcher.jsx
│   │   ├── Insights.jsx
│   │   ├── DarkModeToggle.jsx
│   │   ├── ExportButton.jsx
│   │   ├── FinancialGoals.jsx
│   │   └── CardsSection.jsx
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useMockAPI.js
│   │   ├── useDarkMode.js
│   │   └── useSearch.js
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   ├── InsightsPage.jsx
│   │   └── Settings.jsx
│   │
│   ├── data/
│   │   └── mockTransactions.js
│   │
│   ├── utils/
│   │   ├── exportUtils.js
│   │   ├── filterUtils.js
│   │   └── chartUtils.js
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   └── theme.css
│   │
│   ├── App.jsx
│   └── index.js
│
├── .env
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
🧩 Component Documentation
DashboardHeader

Responsible for the application's top navigation.

Features:

Page title
Search
Role switcher
Notifications
Settings
Help
User profile
Theme controls
Props
onMenuClick
stats
role
onRoleChange
showActions
onSearch
Sidebar

Provides navigation throughout the application.

Features:

Responsive navigation
Collapsible desktop sidebar
Mobile navigation
Navigation links
Active page indication
SummaryCard

Displays important financial metrics.

Examples:

Total Balance
Monthly Income
Monthly Expenses
Savings Rate
TransactionList

Displays transaction information in a structured table.

Features:

Search
Filtering
Sorting
Delete
Transaction details
Admin-only controls

The component uses the useSearch hook for search functionality.

TransactionsOverviewChart

Provides a visual comparison between earnings and spending.

Features:

Income dataset
Expense dataset
Line chart
Area chart
Interactive tooltip
Monthly statistics
SpendingBreakdown

Displays spending distribution by category.

A pie chart makes it easier to understand where money is being spent.

BalanceTrend

Displays historical balance movement.

The chart can help users understand:

Growth
Decline
Monthly changes
Overall financial trends
RoleSwitcher

Allows users to switch between:

Admin
Viewer

The selected role affects which actions are available.

DarkModeToggle

Provides theme switching between:

Light
Dark

The preference is persisted using localStorage.

ExportButton

Provides transaction export functionality.

Supported formats:

CSV
JSON
FinancialGoals

Displays savings goals and progress.

Example:

Emergency Fund
₹65,000 / ₹100,000

65% Complete
CardsSection

Displays credit card-related financial information.

It can show:

Current balance
Credit limit
Available limit
Daily spending limit
🪝 Custom Hooks

The application contains reusable custom hooks.

useLocalStorage

Provides a convenient way to read and write values to localStorage.

useDarkMode

Handles:

Current theme
Theme switching
Persistent theme preference
Applying dark mode
useSearch

Provides reusable search functionality for transaction data.

useMockAPI

Provides an abstraction for mock API operations and prepares the application for future backend integration.

🛠 Utility Functions
exportUtils.js

Responsible for exporting transaction data.

Supported formats:

CSV
JSON
filterUtils.js

Contains filtering and sorting logic.

Filtering can be performed using:

Search
Category
Type
Date Range
chartUtils.js

Contains helper functions used to prepare transaction data for charts.

🗂 Data Model

A transaction follows this structure:

{
  id: 1,
  date: "2024-01-15",
  description: "Salary Deposit",
  amount: 5000,
  category: "Income",
  type: "income"
}

Expense:

{
  id: 2,
  date: "2024-01-20",
  description: "Restaurant",
  amount: 800,
  category: "Food",
  type: "expense"
}
🚀 Installation
Prerequisites

Make sure you have installed:

Node.js v16+
npm or yarn
Git
VS Code or another code editor
Clone Repository
git clone https://github.com/yourusername/finance-dashboard.git

Move into the project:

cd finance-dashboard
Install Dependencies

Using npm:

npm install

Using yarn:

yarn install
Start Development Server
npm start

The application will be available at:

http://localhost:3000
🌍 Environment Setup

Create a .env file in the root directory.

REACT_APP_API_URL=http://localhost:3001
REACT_APP_MOCK_DATA=true
Environment Variables
Variable	Purpose
REACT_APP_API_URL	Backend API URL
REACT_APP_MOCK_DATA	Enables mock data

These variables prepare the application for future backend integration.

📜 Available Scripts
Start
npm start

Runs the application in development mode.

Build
npm run build

Creates an optimized production build.

Test
npm test

Runs the test runner.

Eject
npm run eject

Ejects the Create React App configuration.

This operation is irreversible.

📖 Usage Guide
Step 1 — Open Dashboard

Open the application:

https://finance-dashboard-iota-virid.vercel.app/

The dashboard displays the user's financial summary.

Step 2 — Switch Role

Use the role switcher to select:

Admin
Viewer
Step 3 — Add Transaction

As an Admin:

Open Transactions.
Click + Add Transaction.
Enter transaction details.
Select income or expense.
Submit.

The transaction is added to the application state.

Step 4 — Search Transactions

Use the search box to find transactions by:

Description
Category
Step 5 — Filter Transactions

Apply:

Category
Type
Start Date
End Date
Step 6 — Sort Transactions

Click the relevant table header to sort transaction data.

Step 7 — Export Transactions

Click:

Export

Choose:

CSV
JSON

The browser downloads the selected data.

Step 8 — Change Theme

Click the theme icon to switch between Light and Dark mode.

The preference is saved locally.

🔌 API Integration

The project currently uses mock data and browser persistence.

The application architecture is prepared for a real backend.

A possible production architecture:

React Frontend
       ↓
REST API
       ↓
Node.js / Express
       ↓
Authentication
       ↓
Database

Possible backend technologies:

Node.js
Express.js
MongoDB
PostgreSQL
🔗 Example API Design

A future backend could provide:

GET    /api/transactions
POST   /api/transactions
GET    /api/transactions/:id
PUT    /api/transactions/:id
DELETE /api/transactions/:id

Example:

GET /api/transactions

Response:

[
  {
    "id": 1,
    "description": "Salary",
    "amount": 5000,
    "type": "income"
  }
]
🔐 Production Security Considerations

The current project is primarily a frontend application.

For a production financial application, additional security would be required.

Possible improvements include:

Backend authentication
Authorization middleware
Password hashing
HTTPS
Secure cookies
JWT/session management
Database access controls
Input validation
Rate limiting
API request validation
Audit logging
Encryption of sensitive information

Frontend role switching should not be considered sufficient security for a production application.

⚡ Performance Considerations

The application is designed to remain responsive through:

Reusable components
Centralized state management
Efficient filtering
Component separation
Responsive charts
Browser persistence

For very large transaction datasets, future improvements could include:

Server-side pagination
Database indexing
Server-side filtering
Memoization
Virtualized lists
API caching
📱 Responsive Design

FinanceHub is designed for:

Desktop
Tablet
Mobile

The UI adapts using Tailwind CSS responsive utilities.

Responsive areas include:

Sidebar
Dashboard cards
Charts
Transaction tables
Header
Financial goal cards
Credit card section
🚢 Deployment
Vercel

The application is deployed using Vercel.

Live application:

https://finance-dashboard-iota-virid.vercel.app/

Production Build

Before deployment:

npm run build

This generates:

build/

containing the optimized production application.

🌐 Alternative Deployment

The application can also be deployed using:

Netlify

Upload the production build/ directory.

GitHub Pages

Install:

npm install --save gh-pages

Configure the homepage in package.json and deploy the production build.

🔧 Troubleshooting
react-scripts is not recognized

Run:

npm install

Then:

npm start
Charts are not displaying

Install Recharts:

npm install recharts
Dark mode does not persist

Check:

useDarkMode.js

Make sure the theme is being stored and retrieved from:

localStorage
Blank page after deployment

Check:

Build errors
React Router configuration
Deployment settings
Environment variables
Production build
Sidebar does not collapse

The sidebar state may be stored under:

sidebarCollapsed

Clear localStorage and reload the application if necessary.

🌐 Browser Support

FinanceHub supports modern browsers.

Browser	Support
Chrome	Latest
Firefox	Latest
Edge	Latest
Safari	Latest
iOS Safari	Latest
Android Browser	Latest
🧪 Testing Strategy

Future automated testing can include:

Unit Tests

Test:

Filtering functions
Sorting functions
Export utilities
Financial calculations
Component Tests

Test:

Transaction form
Role switcher
Theme toggle
Dashboard cards
Transaction list
Integration Tests

Test complete workflows:

Login
  ↓
Dashboard
  ↓
Add Transaction
  ↓
Filter Transaction
  ↓
Export Data
🔮 Future Improvements

The current project can be extended significantly.

Backend Integration

Add:

Node.js
Express.js
MongoDB/PostgreSQL
REST API
Authentication

Add:

User registration
Login
Logout
Password reset
JWT/session authentication
Database

Replace localStorage with a persistent database.

Potential schema:

Users
Transactions
FinancialGoals
CreditCards
Categories
Real-Time Updates

WebSockets could be introduced for real-time financial updates.

Advanced Analytics

Future analytics could include:

Monthly spending predictions
Budget recommendations
Category trends
Savings forecasts
Expense anomaly detection
Budget Management

Add:

Monthly Budget
Category Budget
Budget Alerts
Budget Progress

Example:

Food Budget

Spent:  ₹7,500
Limit:  ₹10,000

75% Used
Notifications

Add notifications for:

Budget limits
Large transactions
Savings milestones
Upcoming payments
Mobile Application

The application could be converted into a mobile application using:

React Native
📚 Learning Outcomes

This project provided practical experience with:

React component architecture
React Hooks
Context API
useReducer
State management
Tailwind CSS
Responsive design
Data visualization
React Router
Browser localStorage
CRUD operations
Filtering and sorting
Data export
Custom hooks
Reusable components
Frontend architecture
Deployment using Vercel
💼 Technical Highlights

Some of the key engineering concepts demonstrated in this project include:

Component Reusability

The application is divided into reusable components instead of placing all functionality inside one large component.

Centralized State

Context API and useReducer provide centralized state management.

Separation of Concerns

The project separates:

Components
Pages
Hooks
Context
Utilities
Data
Styles
Responsive UI

Tailwind CSS provides responsive layouts across different screen sizes.

Data Visualization

Recharts converts transaction data into interactive visualizations.

Persistent State

localStorage allows selected application data to remain available after refresh.

📸 Screenshots

Add screenshots of the application here.

Example:

![FinanceHub Dashboard](./screenshots/dashboard.png)

Recommended screenshots:

Dashboard
Transactions page
Insights page
Dark mode
Admin role
Viewer role
Financial goals
Charts
🎯 Project Goals

The main goals of FinanceHub are:

Create an intuitive personal finance dashboard.
Provide useful financial visualizations.
Make transaction management simple.
Demonstrate scalable React component architecture.
Implement centralized state management.
Provide responsive design.
Persist user data locally.
Prepare the frontend for future API integration.
🏆 Key Features Summary
✅ Responsive Dashboard
✅ Transaction CRUD
✅ Search
✅ Filtering
✅ Sorting
✅ CSV Export
✅ JSON Export
✅ Interactive Charts
✅ Financial Insights
✅ Financial Goals
✅ Credit Card Section
✅ Admin / Viewer Roles
✅ Dark Mode
✅ LocalStorage Persistence
✅ Custom Hooks
✅ Context API
✅ useReducer
✅ React Router
✅ Tailwind CSS
✅ Recharts
✅ Vercel Deployment

👩‍💻 Author
Shalini Kumari

B.Tech Information Technology

Interested in:

Software Development
Full Stack Development
Data Structures & Algorithms
React
Backend Development
System Design
🔗 Project Links
Live Demo

https://finance-dashboard-iota-virid.vercel.app/

GitHub Repository

Add your actual GitHub repository URL here.

Made with ❤️ using React and Tailwind CSS

https://finance-dashboard-iota-virid.vercel.app/

