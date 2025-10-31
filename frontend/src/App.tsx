import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';

// Pages
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import DashboardPage from './pages/Dashboard';
import ProfessionalsListPage from './pages/Professionals/List';
import ProfessionalDetailPage from './pages/Professionals/Detail';
import JobsListPage from './pages/Jobs/List';
import JobDetailPage from './pages/Jobs/Detail';

// Admin Pages
import AdminUsersPage from './pages/Admin/Users';
import AdminProfessionsPage from './pages/Admin/Professions';
import AdminProfessionalsPage from './pages/Admin/Professionals';
import AdminJobsPage from './pages/Admin/Jobs';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/professionals" element={<ProfessionalsListPage />} />
            <Route path="/professionals/:id" element={<ProfessionalDetailPage />} />
            <Route path="/jobs" element={<JobsListPage />} />
            <Route path="/jobs/:id" element={<JobDetailPage />} />
          </Route>

          {/* Admin routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin/users" element={<AdminUsersPage />} />
            <Route path="/admin/professions" element={<AdminProfessionsPage />} />
            <Route path="/admin/professionals" element={<AdminProfessionalsPage />} />
            <Route path="/admin/jobs" element={<AdminJobsPage />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
