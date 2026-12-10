export const ROLES = {
  ADMIN: 'Admin',
  SALES_MANAGER: 'Sales Manager',
  SALES_REP: 'Sales Representative',
  MARKETING_MANAGER: 'Marketing Manager',
};

export const ALL_ROLES = Object.values(ROLES);

export const NAV_ITEMS = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    roles: ALL_ROLES,
  },
  {
    label: 'Companies',
    path: '/companies',
    roles: ALL_ROLES,
  },
  {
    label: 'Contacts',
    path: '/contacts',
    roles: ALL_ROLES,
  },
  {
    label: 'Leads',
    path: '/leads',
    roles: ALL_ROLES,
  },
  {
    label: 'Campaigns',
    path: '/campaigns',
    roles: [ROLES.ADMIN, ROLES.MARKETING_MANAGER, ROLES.SALES_MANAGER],
  },
  {
    label: 'Tasks',
    path: '/tasks',
    roles: ALL_ROLES,
  },
  {
    label: 'Notifications',
    path: '/notifications',
    roles: ALL_ROLES,
  },
  {
    label: 'User Management',
    path: '/users',
    roles: [ROLES.ADMIN],
  },
  {
    label: 'Profile',
    path: '/profile',
    roles: ALL_ROLES,
  },
];
