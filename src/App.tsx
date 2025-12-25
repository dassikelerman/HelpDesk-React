import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import TicketsListPage from "./pages/tickets/TicketsListPage";
import TicketDetailPage from "./pages/tickets/TicketDetailPage";
import CreateTicketPage from "./pages/tickets/CreateTicketPage";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import AgentDashboard from "./pages/dashboard/AgentDashboard";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";
import AuthGuard from "./guards/AuthGuard";
import RoleGuard from "./guards/RoleGuard";
import AdminAddStatus from "./components/adminSettings/AdminAddStatus";
import AdminAddPriority from "./components/adminSettings/AdminAddPriority";
import UsersListPage from "./pages/users/UsersListPage";
import UserDetailPage from "./pages/users/UserDetailPage";
import CreateUserPage from "./pages/users/CreateUserPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        
        <Route index element={<Navigate to="/login" />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        <Route path="dashboard/admin" element={
          <AuthGuard><RoleGuard allowedRoles={["admin"]}><AdminDashboard /></RoleGuard></AuthGuard>
        } />

        <Route path="dashboard/agent" element={
          <AuthGuard><RoleGuard allowedRoles={["agent"]}><AgentDashboard /></RoleGuard></AuthGuard>
        } />

        <Route path="dashboard/customer" element={
          <AuthGuard><RoleGuard allowedRoles={["customer"]}><CustomerDashboard /></RoleGuard></AuthGuard>
        } />

        <Route path="tickets" element={<AuthGuard><TicketsListPage /></AuthGuard>} />
        <Route path="tickets/create" element={<AuthGuard><CreateTicketPage /></AuthGuard>} />
        <Route path="tickets/:ticketId" element={<AuthGuard><TicketDetailPage /></AuthGuard>} />

        <Route path="dashboard/admin/statuses" element={
          <AuthGuard><RoleGuard allowedRoles={["admin"]}><AdminAddStatus /></RoleGuard></AuthGuard>
        } />

        <Route path="dashboard/admin/priorities" element={
          <AuthGuard><RoleGuard allowedRoles={["admin"]}><AdminAddPriority /></RoleGuard></AuthGuard>
        } />

        <Route path="dashboard/admin/users" element={
          <AuthGuard><RoleGuard allowedRoles={["admin"]}><UsersListPage /></RoleGuard></AuthGuard>
        } />

        <Route path="dashboard/admin/users/:userId" element={
          <AuthGuard><RoleGuard allowedRoles={["admin"]}><UserDetailPage /></RoleGuard></AuthGuard>
        } />

        <Route path="dashboard/admin/users/create" element={
          <AuthGuard><RoleGuard allowedRoles={["admin"]}><CreateUserPage /></RoleGuard></AuthGuard>
        } />

        {/* 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;