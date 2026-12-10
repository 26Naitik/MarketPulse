import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { companyService } from '../services/companyService';
import { userService } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import FormInput from '../components/common/FormInput';
import IntentBadge from '../components/common/IntentBadge';
import StatusPill from '../components/common/StatusPill';
import AlertBanner from '../components/common/AlertBanner';

const INITIAL_FORM = {
  name: '',
  website: '',
  industry: '',
  location: '',
  employeeCount: '',
  annualRevenue: '',
  companySize: 'Small',
  status: 'Prospect',
  assignedTo: '',
};

export default function CompaniesPage() {
  const { user } = useAuth();
  const canManage = user?.role === ROLES.ADMIN || user?.role === ROLES.SALES_MANAGER;
  const canDelete = user?.role === ROLES.ADMIN;

  const [companies, setCompanies] = useState([]);
  const [salesReps, setSalesReps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // Search, filter, sort, and pagination state
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    location: '',
    companySize: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    page: 1,
    limit: 10,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Create / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [modalError, setModalError] = useState('');
  const [saving, setSaving] = useState(false);

  // Debounce company name search without triggering a duplicate mount fetch
  useEffect(() => {
    if (searchInput === debouncedSearch) return;
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setFilters((prev) => ({ ...prev, page: 1 }));
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput, debouncedSearch]);

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    try {
      const res = await companyService.getCompanies({
        search: debouncedSearch,
        industry: filters.industry,
        location: filters.location,
        companySize: filters.companySize,
        status: filters.status,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        page: filters.page,
        limit: filters.limit,
      });
      setCompanies(res.companies || []);
      setPagination(
        res.pagination || { page: 1, limit: 10, total: 0, totalPages: 1 }
      );
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to load companies.',
      });
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, filters]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  useEffect(() => {
    if (!canManage) return;
    userService
      .getUsers()
      .then((res) => {
        const reps = (res.users || []).filter(
          (u) => u.role === ROLES.SALES_REP && u.isActive
        );
        setSalesReps(reps);
      })
      .catch(() => {});
  }, [canManage]);

  const openCreateModal = () => {
    setEditingCompany(null);
    setForm(INITIAL_FORM);
    setModalError('');
    setModalOpen(true);
  };

  const openEditModal = (company) => {
    setEditingCompany(company);
    setModalError('');
    setForm({
      name: company.name || '',
      website: company.website || '',
      industry: company.industry || '',
      location: company.location || '',
      employeeCount: company.employeeCount ?? '',
      annualRevenue: company.annualRevenue ?? '',
      companySize: company.companySize || 'Small',
      status: company.status || 'Prospect',
      assignedTo: company.assignedTo?._id || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setModalError('');
    setFeedback({ type: '', text: '' });

    const payload = {
      ...form,
      employeeCount: form.employeeCount === '' ? 0 : Number(form.employeeCount),
      annualRevenue: form.annualRevenue === '' ? 0 : Number(form.annualRevenue),
      assignedTo: form.assignedTo || null,
    };

    try {
      if (editingCompany) {
        await companyService.updateCompany(editingCompany._id, payload);
        setFeedback({ type: 'success', text: 'Company updated successfully.' });
      } else {
        await companyService.createCompany(payload);
        setFeedback({ type: 'success', text: 'Company created successfully.' });
      }
      setModalOpen(false);
      await fetchCompanies();
    } catch (err) {
      setModalError(err.response?.data?.message || 'Failed to save company.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (company) => {
    if (!window.confirm(`Delete company "${company.name}"?`)) return;
    try {
      await companyService.deleteCompany(company._id);
      setFeedback({ type: 'success', text: 'Company deleted successfully.' });
      await fetchCompanies();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to delete company.',
      });
    }
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setFilters({
      industry: '',
      location: '',
      companySize: '',
      status: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
      page: 1,
      limit: 10,
    });
  };

  const columns = [
    {
      key: 'name',
      label: 'Company Name',
      render: (row) => (
        <Link
          to={`/companies/${row._id}`}
          className="font-semibold text-brand-600 hover:underline"
        >
          {row.name}
        </Link>
      ),
    },
    { key: 'industry', label: 'Industry' },
    { key: 'location', label: 'Location' },
    { key: 'companySize', label: 'Size' },
    {
      key: 'annualRevenue',
      label: 'Annual Revenue',
      render: (row) =>
        row.annualRevenue ? `$${Number(row.annualRevenue).toLocaleString()}` : '—',
    },
    {
      key: 'intentScore',
      label: 'Intent Score',
      render: (row) => <IntentBadge score={row.intentScore || 0} />,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusPill status={row.status} />,
    },
    {
      key: 'assignedTo',
      label: 'Assigned Rep',
      render: (row) => row.assignedTo?.name || 'Unassigned',
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/companies/${row._id}`}
            className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            View
          </Link>
          {canManage && (
            <Button
              variant="secondary"
              onClick={() => openEditModal(row)}
              className="px-2.5 py-1 text-xs"
            >
              Edit
            </Button>
          )}
          {canDelete && (
            <Button
              variant="danger"
              onClick={() => handleDelete(row)}
              className="px-2.5 py-1 text-xs"
            >
              Delete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Companies</h2>
          <p className="text-sm text-slate-500">
            Centralized B2B accounts with search, filters, sorting, and server-side pagination.
          </p>
        </div>
        {canManage && <Button onClick={openCreateModal}>+ Add Company</Button>}
      </div>

      <AlertBanner
        type={feedback.type}
        message={feedback.text}
        onClose={() => setFeedback({ type: '', text: '' })}
      />

      {/* Search, Filters & Sorting */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-6">
        <FormInput
          id="search-company"
          placeholder="Search company name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <FormInput
          id="filter-industry"
          placeholder="Filter industry (e.g., Jewellery)"
          value={filters.industry}
          onChange={(e) => updateFilter('industry', e.target.value)}
        />
        <FormInput
          id="filter-location"
          placeholder="Filter location (e.g., Mumbai)"
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
        />
        <FormInput
          id="filter-size"
          type="select"
          value={filters.companySize}
          onChange={(e) => updateFilter('companySize', e.target.value)}
          options={[
            { label: 'All Sizes', value: '' },
            { label: 'Small', value: 'Small' },
            { label: 'Medium', value: 'Medium' },
            { label: 'Large', value: 'Large' },
          ]}
        />
        <FormInput
          id="filter-status"
          type="select"
          value={filters.status}
          onChange={(e) => updateFilter('status', e.target.value)}
          options={[
            { label: 'All Statuses', value: '' },
            { label: 'Prospect', value: 'Prospect' },
            { label: 'Customer', value: 'Customer' },
            { label: 'Inactive', value: 'Inactive' },
          ]}
        />
        <div className="flex gap-2">
          <select
            aria-label="Sort companies"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            value={`${filters.sortBy}:${filters.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split(':');
              setFilters((prev) => ({ ...prev, sortBy, sortOrder, page: 1 }));
            }}
          >
            <option value="createdAt:desc">Newest First</option>
            <option value="intentScore:desc">Intent Score (High → Low)</option>
            <option value="intentScore:asc">Intent Score (Low → High)</option>
            <option value="annualRevenue:desc">Revenue (High → Low)</option>
            <option value="annualRevenue:asc">Revenue (Low → High)</option>
            <option value="name:asc">Name (A → Z)</option>
          </select>
          <Button variant="secondary" onClick={resetFilters} className="px-3">
            Reset
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={companies}
        loading={loading}
        keyField="_id"
        emptyMessage="No companies match your current criteria."
      />

      {/* Server-side Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
        <span>
          Showing page <span className="font-semibold text-slate-900">{pagination.page}</span> of{' '}
          <span className="font-semibold text-slate-900">{pagination.totalPages}</span> ({pagination.total}{' '}
          total companies)
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            disabled={pagination.page <= 1}
            onClick={() =>
              setFilters((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }))
            }
            className="px-3 py-1.5 text-xs"
          >
            Previous
          </Button>
          <Button
            variant="secondary"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                page: Math.min(pagination.totalPages, prev.page + 1),
              }))
            }
            className="px-3 py-1.5 text-xs"
          >
            Next
          </Button>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        title={editingCompany ? 'Edit Company' : 'Add New Company'}
        onClose={() => setModalOpen(false)}
      >
        <div className="mb-3">
          <AlertBanner
            type="error"
            message={modalError}
            onClose={() => setModalError('')}
          />
        </div>
        <form onSubmit={handleSave} className="space-y-3">
          <FormInput
            id="comp-name"
            label="Company Name"
            required
            placeholder="ABC Jewellery Pvt Ltd"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <FormInput
              id="comp-industry"
              label="Industry"
              required
              placeholder="Jewellery"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
            />
            <FormInput
              id="comp-location"
              label="Location"
              required
              placeholder="Mumbai, India"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <FormInput
            id="comp-website"
            label="Website"
            placeholder="https://abcjewellery.com"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <FormInput
              id="comp-employees"
              label="Employee Count"
              type="number"
              min="0"
              value={form.employeeCount}
              onChange={(e) => setForm({ ...form, employeeCount: e.target.value })}
            />
            <FormInput
              id="comp-revenue"
              label="Annual Revenue ($)"
              type="number"
              min="0"
              value={form.annualRevenue}
              onChange={(e) => setForm({ ...form, annualRevenue: e.target.value })}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormInput
              id="comp-size"
              label="Company Size"
              type="select"
              options={['Small', 'Medium', 'Large']}
              value={form.companySize}
              onChange={(e) => setForm({ ...form, companySize: e.target.value })}
            />
            <FormInput
              id="comp-status"
              label="Account Status"
              type="select"
              options={['Prospect', 'Customer', 'Inactive']}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            />
          </div>
          <FormInput
            id="comp-rep"
            label="Assign Sales Representative"
            type="select"
            value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
            options={[
              { label: 'Unassigned', value: '' },
              ...salesReps.map((rep) => ({
                label: `${rep.name} (${rep.email})`,
                value: rep.id,
              })),
            ]}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {editingCompany ? 'Save Changes' : 'Create Company'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
