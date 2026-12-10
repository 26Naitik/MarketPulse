import { useEffect, useState } from 'react';
import { userService } from '../services/userService';
import { ALL_ROLES, ROLES } from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import DataTable from '../components/common/DataTable';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import FormInput from '../components/common/FormInput';
import StatusPill from '../components/common/StatusPill';
import AlertBanner from '../components/common/AlertBanner';

export default function UserManagementPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [modalError, setModalError] = useState('');
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ROLES.SALES_REP,
    isActive: 'true',
  });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getUsers();
      setUsers(res.users || []);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to fetch users.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const openCreateModal = () => {
    setEditingUser(null);
    setModalError('');
    setForm({
      name: '',
      email: '',
      password: '',
      role: ROLES.SALES_REP,
      isActive: 'true',
    });
    setModalOpen(true);
  };

  const openEditModal = (row) => {
    setEditingUser(row);
    setModalError('');
    setForm({
      name: row.name,
      email: row.email,
      password: '',
      role: row.role,
      isActive: String(row.isActive),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setModalError('');
    setFeedback({ type: '', text: '' });

    try {
      if (editingUser) {
        await userService.updateUser(editingUser.id, {
          name: form.name,
          email: form.email,
          role: form.role,
          isActive: form.isActive === 'true',
        });
        setFeedback({ type: 'success', text: 'User updated successfully.' });
      } else {
        await userService.createUser({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        });
        setFeedback({ type: 'success', text: 'User created successfully.' });
      }
      setModalOpen(false);
      await loadUsers();
    } catch (err) {
      setModalError(err.response?.data?.message || 'Unable to save user.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete user "${row.name}"?`)) return;
    try {
      await userService.deleteUser(row.id);
      setFeedback({ type: 'success', text: 'User deleted successfully.' });
      await loadUsers();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to delete user.',
      });
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    {
      key: 'isActive',
      label: 'Status',
      render: (row) => <StatusPill status={row.isActive ? 'Active' : 'Inactive'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => openEditModal(row)}
            className="px-2.5 py-1 text-xs"
          >
            Edit
          </Button>
          {row.id !== currentUser?.id && (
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
          <h2 className="text-xl font-bold text-slate-900">User Management</h2>
          <p className="text-sm text-slate-500">
            Create users and assign roles (Admin, Sales Manager, Sales Representative, Marketing Manager).
          </p>
        </div>
        <Button onClick={openCreateModal}>+ Add User</Button>
      </div>

      <AlertBanner
        type={feedback.type}
        message={feedback.text}
        onClose={() => setFeedback({ type: '', text: '' })}
      />

      <DataTable
        columns={columns}
        data={users}
        loading={loading}
        emptyMessage="No users found."
      />

      <Modal
        isOpen={modalOpen}
        title={editingUser ? 'Edit User' : 'Create New User'}
        onClose={() => setModalOpen(false)}
      >
        <div className="mb-3">
          <AlertBanner
            type="error"
            message={modalError}
            onClose={() => setModalError('')}
          />
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <FormInput
            id="user-name"
            label="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <FormInput
            id="user-email"
            label="Email Address"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {!editingUser && (
            <FormInput
              id="user-password"
              label="Initial Password"
              type="password"
              required
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          )}
          <FormInput
            id="user-role"
            label="Role"
            type="select"
            options={ALL_ROLES}
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
          {editingUser && (
            <FormInput
              id="user-status"
              label="Account Status"
              type="select"
              options={[
                { label: 'Active', value: 'true' },
                { label: 'Inactive', value: 'false' },
              ]}
              value={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.value })}
            />
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {editingUser ? 'Save Changes' : 'Create User'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
