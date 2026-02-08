# Loan Collection Management Dashboard

A modern, mobile-first dashboard for microfinance field agents to manage daily loan collections.

## Features

- 🔐 **Simple Login** - Mock authentication for demo
- 🏠 **Home Dashboard** - Quick stats and collection targets
- 👥 **Customer Management** - View, filter, and search customers
- 💰 **Payment Collection** - Record payments with multiple methods
- 📊 **Analytics** - Visual insights with charts and metrics
- 📱 **Mobile-First Design** - Optimized for field agents on the go

## Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Vite** - Build tool

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### 3. Login Credentials (Mock)
- **Agent ID**: AG001
- **Password**: password

## Features Overview

### Login Screen
- Simple authentication interface
- Pre-filled credentials for testing

### Home View
- Welcome message with agent details
- Collection target display
- Quick stats: Customers, Collected, Pending, Overdue

### Customers View
- List of 18 mock customers
- Color-coded status (Green=Paid, Yellow=Pending, Red=Overdue)
- Filter by loan type (Daily/Weekly/Monthly) or status
- Search by customer name
- Click any customer for details

### Customer Detail View
- Complete customer and loan information
- Last 5 payment transactions
- "Record Payment" button for pending customers

### Payment Modal
- Pre-filled EMI amount (editable)
- Payment method selection (Cash/UPI/Bank Transfer)
- Optional notes field
- Real-time stats update after recording

### Dashboard View
- Collection progress bar (target vs actual)
- Key metrics: Total Collected, Efficiency %, Visited/Total, Overdue
- Pie chart: Payment status distribution
- Bar chart: Last 7 days collection trend

### Bottom Navigation
- Fixed navigation bar with 3 tabs
- Easy switching between Home, Customers, and Dashboard

## Mock Data

The dashboard includes 18 sample customers with:
- Varied loan types (Daily, Weekly, Monthly)
- Different payment statuses (Paid, Pending, Overdue)
- Realistic Indian names and amounts (₹5,000 - ₹1,20,000)
- Payment history for each customer

## Color Scheme

- **Primary**: Blue (#3b82f6) - Trust and professionalism
- **Success**: Green (#10b981) - Paid status
- **Warning**: Yellow (#f59e0b) - Pending status
- **Danger**: Red (#ef4444) - Overdue status

## Mobile Optimization

- Touch-friendly buttons and inputs
- Bottom navigation for thumb reach
- Responsive grid layouts
- Smooth transitions
- Large, readable text

## Build for Production

```bash
npm run build
```

Optimized files will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

---

**Note**: This is a prototype with mock data. For production use, integrate with a real backend API.
