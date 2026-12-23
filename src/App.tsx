import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet } from
'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { GrievanceProvider } from './context/GrievanceContext';
import { BottomNav } from './components/BottomNav';
import { AdminSidebar } from './components/AdminSidebar';
import { PolicySidebar } from './components/PolicySidebar';
import { EntitySidebar } from './components/EntitySidebar';
import { LanguageSelect } from './pages/LanguageSelect';
import { Home } from './pages/Home';
import { SubmitWizard } from './pages/SubmitWizard';
import { SuccessScreen } from './pages/SuccessScreen';
import { TrackComplaint } from './pages/TrackComplaint';
import { Help } from './pages/Help';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminComplaintDetail } from './pages/AdminComplaintDetail';
import { AdminComplaints } from './pages/AdminComplaints';
import { AdminAnalytics } from './pages/AdminAnalytics';
import { PolicyLogin } from './pages/PolicyLogin';
import { PolicyDashboard } from './pages/PolicyDashboard';
import { PolicyComplaints } from './pages/PolicyComplaints';
import { PolicyComplaintDetail } from './pages/PolicyComplaintDetail';
import { PolicyAnalytics } from './pages/PolicyAnalytics';
import { EntityLogin } from './pages/EntityLogin';
import { EntityDashboard } from './pages/EntityDashboard';
import { EntityCases } from './pages/EntityCases';
import { EntityCaseDetail } from './pages/EntityCaseDetail';
function ProtectedRoute({ children }: {children: React.ReactNode;}) {
  const { isAdmin } = useAuth();
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}
function PolicyProtectedRoute({ children }: {children: React.ReactNode;}) {
  const { isPolicyMaker } = useAuth();
  if (!isPolicyMaker) return <Navigate to="/policy/login" replace />;
  return <>{children}</>;
}
function EntityProtectedRoute({ children }: {children: React.ReactNode;}) {
  const { isEntity } = useAuth();
  if (!isEntity) return <Navigate to="/entity/login" replace />;
  return <>{children}</>;
}
// Layout for Worker Portal (Mobile Constrained)
function WorkerLayout() {
  const { language } = useLanguage();
  if (!language) return <Navigate to="/" replace />;
  return (
    <div className="max-w-md mx-auto min-h-screen bg-warmWhite shadow-2xl relative overflow-hidden">
      <Outlet />
      <BottomNav />
    </div>);

}
// Layout for Admin Portal (Full Width)
function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <Outlet />
      </div>
    </div>);

}
// Layout for Policy Maker Portal (Full Width)
function PolicyLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <PolicySidebar />
      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <Outlet />
      </div>
    </div>);

}
// Layout for Entity Portal (Full Width)
function EntityLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <EntitySidebar />
      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <Outlet />
      </div>
    </div>);

}
function AppContent() {
  return (
    <Routes>
      {/* Language Selection - Always the entry point */}
      <Route
        path="/"
        element={
        <div className="max-w-md mx-auto min-h-screen bg-warmWhite shadow-2xl relative overflow-hidden">
            <LanguageSelect />
          </div>
        } />
      

      {/* Worker Routes */}
      <Route element={<WorkerLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/language" element={<LanguageSelect />} />
        <Route path="/submit" element={<SubmitWizard />} />
        <Route path="/success" element={<SuccessScreen />} />
        <Route path="/track" element={<TrackComplaint />} />
        <Route path="/help" element={<Help />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
        <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
        
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="complaints" element={<AdminComplaints />} />
        <Route path="complaints/:id" element={<AdminComplaintDetail />} />
        <Route path="analytics" element={<AdminAnalytics />} />
      </Route>

      {/* Policy Maker Routes */}
      <Route path="/policy/login" element={<PolicyLogin />} />
      <Route
        path="/policy"
        element={
        <PolicyProtectedRoute>
            <PolicyLayout />
          </PolicyProtectedRoute>
        }>
        
        <Route index element={<Navigate to="/policy/dashboard" replace />} />
        <Route path="dashboard" element={<PolicyDashboard />} />
        <Route path="complaints" element={<PolicyComplaints />} />
        <Route path="complaints/:id" element={<PolicyComplaintDetail />} />
        <Route path="analytics" element={<PolicyAnalytics />} />
      </Route>

      {/* Entity Routes */}
      <Route path="/entity/login" element={<EntityLogin />} />
      <Route
        path="/entity"
        element={
        <EntityProtectedRoute>
            <EntityLayout />
          </EntityProtectedRoute>
        }>
        
        <Route index element={<Navigate to="/entity/dashboard" replace />} />
        <Route path="dashboard" element={<EntityDashboard />} />
        <Route path="cases" element={<EntityCases />} />
        <Route path="cases/:id" element={<EntityCaseDetail />} />
      </Route>
    </Routes>);

}
export function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <GrievanceProvider>
            <AppContent />
          </GrievanceProvider>
        </AuthProvider>
      </LanguageProvider>
    </Router>);

}