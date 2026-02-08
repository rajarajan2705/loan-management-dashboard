import React, { useState, useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data
const MOCK_AGENT = {
  name: "Rajesh Kumar",
  branch: "Chennai - Anna Nagar",
  agentId: "AG001",
  targetAmount: 125000
};

const MOCK_CUSTOMERS = [
  {
    id: 1, name: "Lakshmi Devi", loanId: "LN001", phone: "9876543210", loanType: "daily",
    principal: 50000, paidAmount: 35000, balance: 15000, emiAmount: 500, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-02-06", amount: 500, method: "Cash" },
      { date: "2026-02-05", amount: 500, method: "UPI" },
      { date: "2026-02-04", amount: 500, method: "Cash" },
    ]
  },
  {
    id: 2, name: "Murugan S", loanId: "LN002", phone: "9876543211", loanType: "weekly",
    principal: 30000, paidAmount: 22000, balance: 8000, emiAmount: 2000, dueDate: "2026-02-07",
    overdueDays: 0, status: "paid", paymentHistory: [
      { date: "2026-02-07", amount: 2000, method: "UPI" },
      { date: "2026-01-31", amount: 2000, method: "Cash" },
    ]
  },
  {
    id: 3, name: "Priya Selvam", loanId: "LN003", phone: "9876543212", loanType: "daily",
    principal: 25000, paidAmount: 20000, balance: 5000, emiAmount: 400, dueDate: "2026-02-05",
    overdueDays: 2, status: "overdue", paymentHistory: [
      { date: "2026-02-04", amount: 400, method: "Cash" },
      { date: "2026-02-03", amount: 400, method: "Cash" },
    ]
  },
  {
    id: 4, name: "Karthik Raja", loanId: "LN004", phone: "9876543213", loanType: "monthly",
    principal: 100000, paidAmount: 60000, balance: 40000, emiAmount: 10000, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-01-07", amount: 10000, method: "Bank Transfer" },
      { date: "2025-12-07", amount: 10000, method: "UPI" },
    ]
  },
  {
    id: 5, name: "Anitha Kumari", loanId: "LN005", phone: "9876543214", loanType: "daily",
    principal: 15000, paidAmount: 12500, balance: 2500, emiAmount: 300, dueDate: "2026-02-07",
    overdueDays: 0, status: "paid", paymentHistory: [
      { date: "2026-02-07", amount: 300, method: "Cash" },
      { date: "2026-02-06", amount: 300, method: "Cash" },
    ]
  },
  {
    id: 6, name: "Venkatesh M", loanId: "LN006", phone: "9876543215", loanType: "weekly",
    principal: 45000, paidAmount: 30000, balance: 15000, emiAmount: 3000, dueDate: "2026-02-04",
    overdueDays: 3, status: "overdue", paymentHistory: [
      { date: "2026-01-28", amount: 3000, method: "UPI" },
    ]
  },
  {
    id: 7, name: "Meena Bai", loanId: "LN007", phone: "9876543216", loanType: "daily",
    principal: 20000, paidAmount: 15000, balance: 5000, emiAmount: 350, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-02-06", amount: 350, method: "Cash" },
    ]
  },
  {
    id: 8, name: "Suresh Babu", loanId: "LN008", phone: "9876543217", loanType: "monthly",
    principal: 80000, paidAmount: 48000, balance: 32000, emiAmount: 8000, dueDate: "2026-02-07",
    overdueDays: 0, status: "paid", paymentHistory: [
      { date: "2026-02-07", amount: 8000, method: "Bank Transfer" },
    ]
  },
  {
    id: 9, name: "Divya Lakshmi", loanId: "LN009", phone: "9876543218", loanType: "daily",
    principal: 35000, paidAmount: 28000, balance: 7000, emiAmount: 450, dueDate: "2026-02-06",
    overdueDays: 1, status: "overdue", paymentHistory: [
      { date: "2026-02-05", amount: 450, method: "UPI" },
    ]
  },
  {
    id: 10, name: "Ramesh Kumar", loanId: "LN010", phone: "9876543219", loanType: "weekly",
    principal: 40000, paidAmount: 32000, balance: 8000, emiAmount: 2500, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-01-31", amount: 2500, method: "Cash" },
    ]
  },
  {
    id: 11, name: "Kavitha S", loanId: "LN011", phone: "9876543220", loanType: "daily",
    principal: 18000, paidAmount: 14000, balance: 4000, emiAmount: 320, dueDate: "2026-02-07",
    overdueDays: 0, status: "paid", paymentHistory: [
      { date: "2026-02-07", amount: 320, method: "Cash" },
    ]
  },
  {
    id: 12, name: "Selvam Raj", loanId: "LN012", phone: "9876543221", loanType: "monthly",
    principal: 120000, paidAmount: 72000, balance: 48000, emiAmount: 12000, dueDate: "2026-02-03",
    overdueDays: 4, status: "overdue", paymentHistory: [
      { date: "2026-01-03", amount: 12000, method: "Bank Transfer" },
    ]
  },
  {
    id: 13, name: "Deepa Devi", loanId: "LN013", phone: "9876543222", loanType: "weekly",
    principal: 28000, paidAmount: 20000, balance: 8000, emiAmount: 2000, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-01-31", amount: 2000, method: "UPI" },
    ]
  },
  {
    id: 14, name: "Arumugam P", loanId: "LN014", phone: "9876543223", loanType: "daily",
    principal: 22000, paidAmount: 18000, balance: 4000, emiAmount: 380, dueDate: "2026-02-07",
    overdueDays: 0, status: "paid", paymentHistory: [
      { date: "2026-02-07", amount: 380, method: "Cash" },
    ]
  },
  {
    id: 15, name: "Sangeetha Kumari", loanId: "LN015", phone: "9876543224", loanType: "daily",
    principal: 32000, paidAmount: 24000, balance: 8000, emiAmount: 420, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-02-06", amount: 420, method: "Cash" },
    ]
  },
  {
    id: 16, name: "Prakash M", loanId: "LN016", phone: "9876543225", loanType: "weekly",
    principal: 35000, paidAmount: 25000, balance: 10000, emiAmount: 2500, dueDate: "2026-02-05",
    overdueDays: 2, status: "overdue", paymentHistory: [
      { date: "2026-01-29", amount: 2500, method: "Cash" },
    ]
  },
  {
    id: 17, name: "Vijaya Lakshmi", loanId: "LN017", phone: "9876543226", loanType: "monthly",
    principal: 90000, paidAmount: 54000, balance: 36000, emiAmount: 9000, dueDate: "2026-02-07",
    overdueDays: 0, status: "paid", paymentHistory: [
      { date: "2026-02-07", amount: 9000, method: "UPI" },
    ]
  },
  {
    id: 18, name: "Ganesan R", loanId: "LN018", phone: "9876543227", loanType: "daily",
    principal: 28000, paidAmount: 21000, balance: 7000, emiAmount: 400, dueDate: "2026-02-07",
    overdueDays: 0, status: "pending", paymentHistory: [
      { date: "2026-02-06", amount: 400, method: "Cash" },
    ]
  },
];

const LAST_7_DAYS = [
  { date: "01 Feb", amount: 18500 },
  { date: "02 Feb", amount: 22000 },
  { date: "03 Feb", amount: 19800 },
  { date: "04 Feb", amount: 24500 },
  { date: "05 Feb", amount: 21000 },
  { date: "06 Feb", amount: 23200 },
  { date: "07 Feb", amount: 28500 },
];

const LoanDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentForm, setPaymentForm] = useState({
    amount: 0,
    method: 'Cash',
    notes: ''
  });

  // Calculate statistics
  const stats = useMemo(() => {
    const totalCustomers = customers.length;
    const paidToday = customers.filter(c => c.status === 'paid').length;
    const totalCollected = customers
      .filter(c => c.status === 'paid')
      .reduce((sum, c) => sum + c.emiAmount, 0);
    const pendingAmount = customers
      .filter(c => c.status !== 'paid')
      .reduce((sum, c) => sum + c.emiAmount, 0);
    const overdueCount = customers.filter(c => c.status === 'overdue').length;
    const pendingCount = customers.filter(c => c.status === 'pending').length;
    const efficiency = ((paidToday / totalCustomers) * 100).toFixed(1);

    return {
      totalCustomers,
      paidToday,
      totalCollected,
      pendingAmount,
      overdueCount,
      pendingCount,
      efficiency
    };
  }, [customers]);

  // Filter customers
  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        filterType === 'all' ||
        (filterType === 'overdue' && customer.status === 'overdue') ||
        customer.loanType === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [customers, filterType, searchQuery]);

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setCurrentView('home');
  };

  // Handle payment recording
  const handleRecordPayment = () => {
    if (!selectedCustomer || !paymentForm.amount) return;

    const updatedCustomers = customers.map(customer => {
      if (customer.id === selectedCustomer.id) {
        const newPaidAmount = customer.paidAmount + parseFloat(paymentForm.amount);
        const newBalance = customer.balance - parseFloat(paymentForm.amount);
        return {
          ...customer,
          paidAmount: newPaidAmount,
          balance: newBalance,
          status: 'paid',
          overdueDays: 0,
          paymentHistory: [
            { date: "2026-02-07", amount: parseFloat(paymentForm.amount), method: paymentForm.method },
            ...customer.paymentHistory
          ]
        };
      }
      return customer;
    });

    setCustomers(updatedCustomers);
    setShowPaymentModal(false);
    setPaymentForm({ amount: 0, method: 'Cash', notes: '' });

    // Show success message
    setTimeout(() => {
      setSelectedCustomer(null);
      setCurrentView('customers');
    }, 500);
  };

  // Open payment modal
  const openPaymentModal = (customer) => {
    setSelectedCustomer(customer);
    setPaymentForm({
      amount: customer.emiAmount,
      method: 'Cash',
      notes: ''
    });
    setShowPaymentModal(true);
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Field Agent Portal</h1>
            <p className="text-gray-600">Microfinance Collection System</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Agent ID</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your Agent ID"
                defaultValue="AG001"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
                defaultValue="password"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Home Screen
  const HomeView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Welcome back, {MOCK_AGENT.name}!</h2>
        <p className="text-blue-100 mb-4">{MOCK_AGENT.branch}</p>
        <div className="bg-white/20 backdrop-blur rounded-lg p-4">
          <p className="text-sm text-blue-100 mb-1">Today's Target</p>
          <p className="text-3xl font-bold">₹{MOCK_AGENT.targetAmount.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600 text-sm">Customers</p>
            <div className="bg-blue-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-800">{stats.totalCustomers}</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600 text-sm">Collected</p>
            <div className="bg-green-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-green-600">₹{stats.totalCollected.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600 text-sm">Pending</p>
            <div className="bg-yellow-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-yellow-600">₹{stats.pendingAmount.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600 text-sm">Overdue</p>
            <div className="bg-red-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-red-600">{stats.overdueCount}</p>
        </div>
      </div>

      <button
        onClick={() => setCurrentView('customers')}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
      >
        View Today's Customers
      </button>
    </div>
  );

  // Customers View
  const CustomersView = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Today's Customers</h2>

      <input
        type="text"
        placeholder="Search customer name..."
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'daily', 'weekly', 'monthly', 'overdue'].map(type => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              filterType === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredCustomers.map(customer => {
          const statusColors = {
            paid: 'border-l-green-500 bg-green-50',
            pending: 'border-l-yellow-500 bg-yellow-50',
            overdue: 'border-l-red-500 bg-red-50'
          };
          const statusBadges = {
            paid: 'bg-green-100 text-green-800',
            pending: 'bg-yellow-100 text-yellow-800',
            overdue: 'bg-red-100 text-red-800'
          };

          return (
            <div
              key={customer.id}
              onClick={() => {
                setSelectedCustomer(customer);
                setCurrentView('detail');
              }}
              className={`bg-white rounded-xl p-4 border-l-4 ${statusColors[customer.status]} shadow-md cursor-pointer hover:shadow-lg transition-shadow`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{customer.name}</h3>
                  <p className="text-sm text-gray-600">{customer.loanId}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadges[customer.status]}`}>
                  {customer.status.toUpperCase()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">EMI Amount</p>
                  <p className="font-bold text-gray-800">₹{customer.emiAmount.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-gray-600">Loan Type</p>
                  <p className="font-bold text-gray-800 capitalize">{customer.loanType}</p>
                </div>
                <div>
                  <p className="text-gray-600">Balance</p>
                  <p className="font-bold text-gray-800">₹{customer.balance.toLocaleString('en-IN')}</p>
                </div>
                {customer.overdueDays > 0 && (
                  <div>
                    <p className="text-gray-600">Overdue</p>
                    <p className="font-bold text-red-600">{customer.overdueDays} days</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // Customer Detail View
  const CustomerDetailView = () => {
    if (!selectedCustomer) return null;

    return (
      <div className="space-y-4">
        <button
          onClick={() => {
            setSelectedCustomer(null);
            setCurrentView('customers');
          }}
          className="flex items-center text-blue-600 font-medium"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Customers
        </button>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedCustomer.name}</h2>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Loan ID</span>
              <span className="font-semibold">{selectedCustomer.loanId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Phone</span>
              <span className="font-semibold">{selectedCustomer.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Loan Type</span>
              <span className="font-semibold capitalize">{selectedCustomer.loanType}</span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Loan Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Principal</p>
                <p className="font-bold text-lg">₹{selectedCustomer.principal.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-gray-600">Paid Amount</p>
                <p className="font-bold text-lg text-green-600">₹{selectedCustomer.paidAmount.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-gray-600">Balance</p>
                <p className="font-bold text-lg text-red-600">₹{selectedCustomer.balance.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-gray-600">EMI Amount</p>
                <p className="font-bold text-lg">₹{selectedCustomer.emiAmount.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Payment History</h3>
            <div className="space-y-2">
              {selectedCustomer.paymentHistory.slice(0, 5).map((payment, idx) => (
                <div key={idx} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                  <div>
                    <p className="font-semibold text-gray-800">₹{payment.amount.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-600">{payment.date}</p>
                  </div>
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                    {payment.method}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {selectedCustomer.status !== 'paid' && (
            <button
              onClick={() => openPaymentModal(selectedCustomer)}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              Record Payment
            </button>
          )}
        </div>
      </div>
    );
  };

  // Dashboard View
  const DashboardView = () => {
    const pieData = [
      { name: 'Paid', value: stats.paidToday, color: '#10b981' },
      { name: 'Pending', value: stats.pendingCount, color: '#f59e0b' },
      { name: 'Overdue', value: stats.overdueCount, color: '#ef4444' }
    ];

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="font-bold text-gray-800 mb-4">Collection Progress</h3>
          <div className="mb-2">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Target: ₹{MOCK_AGENT.targetAmount.toLocaleString('en-IN')}</span>
              <span className="font-semibold text-blue-600">
                {((stats.totalCollected / MOCK_AGENT.targetAmount) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-blue-600 to-blue-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((stats.totalCollected / MOCK_AGENT.targetAmount) * 100, 100)}%` }}
              />
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Collected: ₹{stats.totalCollected.toLocaleString('en-IN')} / ₹{MOCK_AGENT.targetAmount.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-sm opacity-90 mb-1">Total Collected</p>
            <p className="text-3xl font-bold">₹{stats.totalCollected.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-sm opacity-90 mb-1">Efficiency</p>
            <p className="text-3xl font-bold">{stats.efficiency}%</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-sm opacity-90 mb-1">Visited</p>
            <p className="text-3xl font-bold">{stats.paidToday}/{stats.totalCustomers}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-sm opacity-90 mb-1">Overdue</p>
            <p className="text-3xl font-bold">{stats.overdueCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="font-bold text-gray-800 mb-4">Payment Status Distribution</h3>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="font-bold text-gray-800 mb-4">Last 7 Days Collection Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={LAST_7_DAYS}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  // Payment Modal
  const PaymentModal = () => {
    if (!showPaymentModal || !selectedCustomer) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Record Payment</h3>

          <div className="mb-4">
            <p className="text-gray-600 mb-1">Customer</p>
            <p className="font-bold text-lg">{selectedCustomer.name}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={paymentForm.amount}
                onChange={(e) => setPaymentForm({ ...paymentForm, amount: parseFloat(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={paymentForm.method}
                onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
              >
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
                value={paymentForm.notes}
                onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
                placeholder="Add any notes..."
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setShowPaymentModal(false)}
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleRecordPayment}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Confirm Payment
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Navigation
  const navItems = [
    { id: 'home', label: 'Home', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )},
    { id: 'customers', label: 'Customers', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )},
    { id: 'dashboard', label: 'Dashboard', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )}
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-2xl mx-auto p-4">
        <div className="mb-6">
          {currentView === 'home' && <HomeView />}
          {currentView === 'customers' && <CustomersView />}
          {currentView === 'detail' && <CustomerDetailView />}
          {currentView === 'dashboard' && <DashboardView />}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-2xl mx-auto flex justify-around">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setSelectedCustomer(null);
              }}
              className={`flex flex-col items-center py-3 px-6 ${
                currentView === item.id || (currentView === 'detail' && item.id === 'customers')
                  ? 'text-blue-600'
                  : 'text-gray-600'
              }`}
            >
              {item.icon}
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <PaymentModal />
    </div>
  );
};

export default LoanDashboard;
