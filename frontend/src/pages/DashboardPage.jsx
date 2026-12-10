import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import StatusPill from '../components/common/StatusPill';
import IntentBadge from '../components/common/IntentBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBanner from '../components/common/AlertBanner';
import { ROLES } from '../utils/constants';
import {
  DEMO_CAMPAIGNS,
  DEMO_COMPANIES,
  DEMO_CONTACTS,
  DEMO_KPI_METRICS,
  DEMO_LEADS,
  DEMO_LEAD_STAGE_BREAKDOWN,
  IS_DEMO_MODE_ENABLED,
} from '../utils/demoData';

const ROLE_CAPABILITIES = {
  [ROLES.ADMIN]: [
    'Manage user accounts and assign roles',
    'View all companies, leads, and campaigns',
    'Access application-wide analytics and settings',
  ],
  [ROLES.SALES_MANAGER]: [
    'View company accounts and team sales analytics',
    'Manage sales representatives and assign leads',
    'Monitor lead conversion across teams',
  ],
  [ROLES.SALES_REP]: [
    'View assigned companies and visitor activity timelines',
    'Manage assigned leads, notes, and status stages',
    'Create and complete follow-up tasks',
  ],
  [ROLES.MARKETING_MANAGER]: [
    'Create and manage targeted marketing campaigns',
    'Filter target companies by industry, location, size, and intent',
    'Monitor campaign analytics and conversion rates',
  ],
};

function DemoDashboardView({ user }) {
  return (
    <div className="space-y-6">
      <AlertBanner
        type="warning"
        message="SAMPLE / DEMO DATA — Local Demo Mode Only. You are signed in as a Demo Admin without a MongoDB or backend connection. All metrics and tables below are sample demonstration data."
      />

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Welcome, {user?.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Role: <span className="font-semibold text-slate-900">{user?.role}</span> •{' '}
              <span className="font-semibold text-amber-700">SAMPLE / DEMO DATA MODE</span>
            </p>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            DEMO ACCOUNT (NO DB)
          </span>
        </div>
      </div>

      {/* Sample KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DEMO_KPI_METRICS.map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {kpi.label}
              </p>
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                DEMO
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{kpi.value}</p>
            <p className="mt-1 text-xs text-slate-500">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Sample Companies & Analytics Breakdown */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              Target Companies (SAMPLE / DEMO DATA)
            </h3>
            <span className="text-xs font-medium text-amber-700">Sample Records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-3 py-2">Company</th>
                  <th className="px-3 py-2">Location</th>
                  <th className="px-3 py-2">Size</th>
                  <th className="px-3 py-2">Intent</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DEMO_COMPANIES.map((co) => (
                  <tr key={co.id}>
                    <td className="px-3 py-2.5 font-medium text-slate-900">{co.name}</td>
                    <td className="px-3 py-2.5 text-slate-600">{co.location}</td>
                    <td className="px-3 py-2.5 text-slate-600">{co.companySize}</td>
                    <td className="px-3 py-2.5">
                      <IntentBadge score={co.intentScore} />
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusPill status={co.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Analytics: Leads by Stage (DEMO)
          </h3>
          <p className="mt-1 text-xs text-slate-500">SAMPLE / DEMO DATA distribution</p>
          <div className="mt-4 space-y-4">
            {DEMO_LEAD_STAGE_BREAKDOWN.map((item) => (
              <div key={item.stage}>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <span>{item.stage}</span>
                  <span>
                    {item.count} leads ({item.percent}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full rounded-full bg-slate-100">
                  <div
                    className="h-2.5 rounded-full bg-brand-600"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sample Leads, Contacts, and Campaigns */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Leads Pipeline (SAMPLE DATA)
          </h3>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {DEMO_LEADS.map((lead) => (
              <li key={lead.id} className="py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-900">{lead.title}</span>
                  <StatusPill status={lead.stage} />
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  {lead.company} • Est. {lead.value}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Key Contacts (SAMPLE DATA)
          </h3>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {DEMO_CONTACTS.map((contact) => (
              <li key={contact.id} className="py-2.5">
                <p className="font-medium text-slate-900">
                  {contact.name} — {contact.designation}
                </p>
                <p className="text-xs text-slate-500">
                  {contact.company} • {contact.email}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Marketing Campaigns (SAMPLE DATA)
          </h3>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {DEMO_CAMPAIGNS.map((camp) => (
              <li key={camp.id} className="py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-900">{camp.name}</span>
                  <StatusPill status={camp.status} />
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{camp.criteria}</p>
                <p className="mt-1 text-xs font-medium text-slate-700">
                  Targeted: {camp.targetedCompanies} • Enquiries: {camp.enquiries} • Conv. Rate:{' '}
                  {camp.conversionRate}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const isDemoSession = Boolean(IS_DEMO_MODE_ENABLED && user?.isDemo);

  const [health, setHealth] = useState(null);
  const [healthLoading, setHealthLoading] = useState(!isDemoSession);
  const [healthError, setHealthError] = useState('');

  useEffect(() => {
    if (isDemoSession) {
      setHealthLoading(false);
      return;
    }

    const fetchHealth = async () => {
      try {
        const res = await authService.checkHealth();
        setHealth(res);
      } catch {
        setHealthError('Could not reach backend health endpoint (/api/health).');
      } finally {
        setHealthLoading(false);
      }
    };

    fetchHealth();
  }, [isDemoSession]);

  if (isDemoSession) {
    return <DemoDashboardView user={user} />;
  }

  const capabilities = ROLE_CAPABILITIES[user?.role] || [];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Welcome, {user?.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Signed in as <span className="font-semibold text-slate-900">{user?.role}</span> • Foundation Milestone (Phases 1–4)
            </p>
          </div>
          <StatusPill status={user?.isActive ? 'Active' : 'Inactive'} />
        </div>
      </div>

      {healthError && <AlertBanner type="warning" message={healthError} />}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Backend API Status
          </p>
          {healthLoading ? (
            <LoadingSpinner label="Checking API..." />
          ) : (
            <div className="mt-2">
              <p className="text-lg font-bold text-emerald-700">
                {health?.success ? 'Connected' : 'Unavailable'}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Database: {health?.database || 'unknown'}
              </p>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            MongoDB Models Ready
          </p>
          <p className="mt-2 text-lg font-bold text-slate-900">9 / 9 Schemas</p>
          <p className="mt-1 text-xs text-slate-500">
            Users, Companies, Contacts, Leads, Activities, Campaigns, CampaignAccounts, Tasks, Notifications
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Analytics Charts Status
          </p>
          <p className="mt-2 text-lg font-bold text-amber-700">Scheduled (Phase 8)</p>
          <p className="mt-1 text-xs text-slate-500">
            Live MongoDB aggregation KPIs & 6 charts will connect after Phases 5–7 CRUD modules are built.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Your Role Permissions ({user?.role})
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
            {capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/profile"
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Manage Profile
            </Link>
            {user?.role === ROLES.ADMIN && (
              <Link
                to="/users"
                className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-700"
              >
                Open User Management
              </Link>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Active Roadmap
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><span className="font-medium text-emerald-700">Done:</span> Phase 1 — Architecture & 9-Collection DB Design</li>
            <li><span className="font-medium text-emerald-700">Done:</span> Phase 2 — React + Vite + Tailwind + Router Layout</li>
            <li><span className="font-medium text-emerald-700">Done:</span> Phase 3 — Express Backend & 9 Mongoose Models</li>
            <li><span className="font-medium text-emerald-700">Done:</span> Phase 4 — JWT Authentication & 4-Role RBAC</li>
            <li><span className="font-medium text-slate-500">Next:</span> Phase 5 — Company, Contact & Lead Management</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
