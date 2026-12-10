import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import RoleGuard from './components/layout/RoleGuard';
import DashboardLayout from './components/layout/DashboardLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import UserManagementPage from './pages/UserManagementPage';
import CompaniesPage from './pages/CompaniesPage';
import CompanyDetailsPage from './pages/CompanyDetailsPage';
import ModulePlaceholderPage from './pages/ModulePlaceholderPage';
import { ROLES } from './utils/constants';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />

              <Route
                path="/users"
                element={
                  <RoleGuard allowedRoles={[ROLES.ADMIN]}>
                    <UserManagementPage />
                  </RoleGuard>
                }
              />

              <Route path="/companies" element={<CompaniesPage />} />
              <Route path="/companies/:id" element={<CompanyDetailsPage />} />
              <Route
                path="/contacts"
                element={
                  <ModulePlaceholderPage
                    title="Contact Management"
                    phase="Phase 5"
                    description="Manage decision-makers and stakeholders associated with target B2B companies."
                    collections={['Contacts', 'Companies']}
                  />
                }
              />
              <Route
                path="/leads"
                element={
                  <ModulePlaceholderPage
                    title="Lead Pipeline Management"
                    phase="Phase 5"
                    description="Track sales opportunities across the 7 pipeline stages (New through Converted/Lost), assign reps, and log notes."
                    collections={['Leads', 'Companies', 'Contacts']}
                  />
                }
              />
              <Route
                path="/campaigns"
                element={
                  <RoleGuard
                    allowedRoles={[
                      ROLES.ADMIN,
                      ROLES.MARKETING_MANAGER,
                      ROLES.SALES_MANAGER,
                    ]}
                  >
                    <ModulePlaceholderPage
                      title="Marketing Campaigns"
                      phase="Phase 7"
                      description="Define audience criteria (industry, location, minimum intent score, company size) and target matching accounts."
                      collections={['Campaigns', 'CampaignAccounts', 'Companies']}
                    />
                  </RoleGuard>
                }
              />
              <Route
                path="/campaigns/:id"
                element={
                  <RoleGuard
                    allowedRoles={[
                      ROLES.ADMIN,
                      ROLES.MARKETING_MANAGER,
                      ROLES.SALES_MANAGER,
                    ]}
                  >
                    <ModulePlaceholderPage
                      title="Campaign Details & Performance"
                      phase="Phase 7"
                      description="View targeted companies, targeted contacts, enquiries, converted leads, and campaign conversion rate."
                      collections={['Campaigns', 'CampaignAccounts']}
                    />
                  </RoleGuard>
                }
              />
              <Route
                path="/tasks"
                element={
                  <ModulePlaceholderPage
                    title="Follow-Up Tasks"
                    phase="Phase 9"
                    description="Create and track follow-up tasks linked to companies and leads across Pending, In Progress, Completed, and Overdue statuses."
                    collections={['Tasks', 'Companies', 'Leads']}
                  />
                }
              />
              <Route
                path="/notifications"
                element={
                  <ModulePlaceholderPage
                    title="Notifications"
                    phase="Phase 9"
                    description="Real-time Socket.IO alerts and persistent MongoDB notification history for high-intent accounts, assigned leads, and due tasks."
                    collections={['Notifications']}
                  />
                }
              />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
