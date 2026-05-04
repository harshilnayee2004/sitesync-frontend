import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SiteDetail from './pages/SiteDetail';
import AddLog from './pages/AddLog';
import AddPayment from './pages/AddPayment';
import AddExpense from './pages/AddExpense';
import AIAssistant from './pages/AIAssistant';
import Profile from './pages/Profile';
import AddAttendance from './pages/AddAttendance';
import Inventory from './pages/Inventory';
import PaymentInvoice from './pages/PaymentInvoice';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/pay/:id" element={<PaymentInvoice />} />
          <Route path="*" element={
            <>
              <Navbar />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/site/:id" element={<ProtectedRoute><SiteDetail /></ProtectedRoute>} />
                <Route path="/site/:id/add-log" element={<ProtectedRoute><AddLog /></ProtectedRoute>} />
                <Route path="/site/:id/add-payment" element={<ProtectedRoute><AddPayment /></ProtectedRoute>} />
                <Route path="/site/:id/add-expense" element={<ProtectedRoute><AddExpense /></ProtectedRoute>} />
                <Route path="/site/:id/add-attendance" element={<ProtectedRoute><AddAttendance /></ProtectedRoute>} />
                <Route path="/site/:id/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
                <Route path="/ai" element={<ProtectedRoute><AIAssistant /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;