import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { companyService } from '../services/companyService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBanner from '../components/common/AlertBanner';
import IntentBadge from '../components/common/IntentBadge';
import StatusPill from '../components/common/StatusPill';

export default function CompanyDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      try {
        const res = await companyService.getCompanyById(id);
        setData(res);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load company details.');
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [id]);

  if (loading) {
    return <LoadingSpinner label="Loading company details..." />;
  }

  if (error) {
    return (
      <div className="space-y-4">
        <AlertBanner type="error" message={error} />
        <Link to="/companies" className="text-sm font-medium text-brand-600 hover:underline">
          ← Back to Companies
        </Link>
      </div>
    );
  }

  const { company, contacts = [], activities = [] } = data || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/companies" className="text-sm font-medium text-brand-600 hover:underline">
            ← Back to Companies
          </Link>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">{company?.name}</h2>
          <p className="text-sm text-slate-500">
            {company?.industry} • {company?.location}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <IntentBadge score={company?.intentScore || 0} />
          <StatusPill status={company?.status} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Website</p>
          <p className="mt-1 text-sm font-medium text-slate-900">{company?.website || '—'}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Company Size</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {company?.companySize} ({company?.employeeCount || 0} employees)
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Annual Revenue</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            ${Number(company?.annualRevenue || 0).toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Assigned Sales Rep</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {company?.assignedTo?.name || 'Unassigned'}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Associated Contacts ({contacts.length})
          </h3>
          {contacts.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              No contacts recorded yet (Contact creation UI will be added in Phase 5).
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 text-sm">
              {contacts.map((c) => (
                <li key={c._id} className="py-2">
                  <p className="font-medium text-slate-900">
                    {c.firstName} {c.lastName} — {c.designation}
                  </p>
                  <p className="text-xs text-slate-500">{c.email}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Website Activity Timeline ({activities.length})
          </h3>
          {activities.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              No website activities recorded yet (Demo ERP website tracking will be added in Phase 6).
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 text-sm">
              {activities.map((act) => (
                <li key={act._id} className="py-2">
                  <p className="font-medium text-slate-900">{act.eventType}</p>
                  <p className="text-xs text-slate-500">
                    {act.visitedPage} • +{act.scoreAwarded} pts
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
