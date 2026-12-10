const ROLES = {
  ADMIN: 'Admin',
  SALES_MANAGER: 'Sales Manager',
  SALES_REP: 'Sales Representative',
  MARKETING_MANAGER: 'Marketing Manager',
};

const ALL_ROLES = Object.values(ROLES);

const COMPANY_SIZES = ['Small', 'Medium', 'Large'];
const COMPANY_STATUSES = ['Prospect', 'Customer', 'Inactive'];
const INTENT_LEVELS = ['Low', 'Medium', 'High'];

const LEAD_STAGES = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal',
  'Negotiation',
  'Converted',
  'Lost',
];

const ACTIVITY_EVENTS = [
  'Homepage Visit',
  'Product Page Visit',
  'Pricing Page Visit',
  'Brochure Download',
  'Contact Form Submission',
  'Repeated Website Visits',
];

const CAMPAIGN_STATUSES = ['Draft', 'Active', 'Completed'];
const CAMPAIGN_ACCOUNT_STATUSES = ['Targeted', 'Engaged', 'Converted'];
const TASK_STATUSES = ['Pending', 'In Progress', 'Completed', 'Overdue'];

const NOTIFICATION_TYPES = [
  'High Intent',
  'Lead Assigned',
  'Task Due',
  'Lead Status Changed',
  'Campaign Target Reached',
];

module.exports = {
  ROLES,
  ALL_ROLES,
  COMPANY_SIZES,
  COMPANY_STATUSES,
  INTENT_LEVELS,
  LEAD_STAGES,
  ACTIVITY_EVENTS,
  CAMPAIGN_STATUSES,
  CAMPAIGN_ACCOUNT_STATUSES,
  TASK_STATUSES,
  NOTIFICATION_TYPES,
};
