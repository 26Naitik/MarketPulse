import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import FormInput from '../components/common/FormInput';
import Button from '../components/common/Button';
import AlertBanner from '../components/common/AlertBanner';

export default function ProfilePage() {
  const { user, updateStoredUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwdForm, setPwdForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [pwdMsg, setPwdMsg] = useState({ type: '', text: '' });
  const [savingPwd, setSavingPwd] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMsg({ type: '', text: '' });

    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      setProfileMsg({ type: 'error', text: 'Name and email are required.' });
      return;
    }

    setSavingProfile(true);
    try {
      const res = await authService.updateProfile({
        name: profileForm.name.trim(),
        email: profileForm.email.trim(),
      });
      updateStoredUser(res.user);
      setProfileMsg({ type: 'success', text: res.message || 'Profile updated.' });
    } catch (err) {
      setProfileMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update profile.',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwdMsg({ type: '', text: '' });

    if (!pwdForm.currentPassword || pwdForm.newPassword.length < 6) {
      setPwdMsg({
        type: 'error',
        text: 'Provide your current password and a new password of at least 6 characters.',
      });
      return;
    }

    if (pwdForm.newPassword !== pwdForm.confirmNewPassword) {
      setPwdMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setSavingPwd(true);
    try {
      const res = await authService.changePassword({
        currentPassword: pwdForm.currentPassword,
        newPassword: pwdForm.newPassword,
      });
      setPwdForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      setPwdMsg({ type: 'success', text: res.message || 'Password updated.' });
    } catch (err) {
      setPwdMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to change password.',
      });
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">User Profile</h2>
        <p className="text-sm text-slate-500">
          Manage your account details and password. Assigned Role: <span className="font-semibold text-slate-800">{user?.role}</span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-slate-900">Profile Information</h3>
          <div className="mb-4">
            <AlertBanner
              type={profileMsg.type}
              message={profileMsg.text}
              onClose={() => setProfileMsg({ type: '', text: '' })}
            />
          </div>
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <FormInput
              id="profile-name"
              label="Full Name"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            />
            <FormInput
              id="profile-email"
              label="Email Address"
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
            />
            <Button type="submit" loading={savingProfile}>
              Save Profile
            </Button>
          </form>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-slate-900">Change Password</h3>
          <div className="mb-4">
            <AlertBanner
              type={pwdMsg.type}
              message={pwdMsg.text}
              onClose={() => setPwdMsg({ type: '', text: '' })}
            />
          </div>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <FormInput
              id="current-password"
              label="Current Password"
              type="password"
              value={pwdForm.currentPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, currentPassword: e.target.value })}
            />
            <FormInput
              id="new-password"
              label="New Password"
              type="password"
              value={pwdForm.newPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })}
            />
            <FormInput
              id="confirm-new-password"
              label="Confirm New Password"
              type="password"
              value={pwdForm.confirmNewPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, confirmNewPassword: e.target.value })}
            />
            <Button type="submit" loading={savingPwd}>
              Update Password
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
