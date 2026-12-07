import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Footer from './components/Footer';

import HomePage from './pages/public/HomePage';
import ListingsPage from './pages/public/ListingsPage';
import PropertyDetailPage from './pages/public/PropertyDetailPage';
import AgentsPage from './pages/public/AgentsPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import TermsPage from './pages/public/TermsPage';
import PrivacyPage from './pages/public/PrivacyPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DealerOverview from './pages/dealer/DealerOverview';
import DealerListings from './pages/dealer/DealerListings';
import AddPropertyPage from './pages/dealer/AddPropertyPage';
import DealerInquiries from './pages/dealer/DealerInquiries';
import BuyerDashboard from './pages/buyer/BuyerDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function AppContent() {
  const { pathname } = useLocation();
  const hideFooterRoutes = ['/login', '/register', '/buyer', '/admin'];
  const showFooter =
    !hideFooterRoutes.includes(pathname) && !pathname.startsWith('/dealer');

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Buyer Portal */}
          <Route
            path="/buyer"
            element={
              <ProtectedRoute allowedRoles={['buyer', 'dealer', 'admin']}>
                <BuyerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Dealer Portal */}
          <Route
            path="/dealer"
            element={
              <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                <DealerOverview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dealer/listings"
            element={
              <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                <DealerListings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dealer/add-listing"
            element={
              <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                <AddPropertyPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dealer/inquiries"
            element={
              <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                <DealerInquiries />
              </ProtectedRoute>
            }
          />

          {/* Admin Portal */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {showFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}