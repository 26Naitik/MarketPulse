/**
 * Temporary Local-Only Demo Mode configuration and SAMPLE / DEMO DATA.
 *
 * Production safeguard:
 * import.meta.env.DEV is false in production builds (vite build), so demo mode
 * is strictly impossible to enable in production even if VITE_DEMO_MODE=true.
 */
export const IS_DEMO_MODE_ENABLED =
  import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === 'true';

export const DEMO_SESSION_KEY = 'marketpulse_demo_session';

export const DEMO_CREDENTIALS = {
  email: 'demo@marketpulse.local',
  password: 'Demo@123',
};

export const DEMO_ADMIN_USER = {
  id: 'demo-admin',
  name: 'Demo Admin (Sample Mode)',
  email: DEMO_CREDENTIALS.email,
  role: 'Admin',
  isActive: true,
  isDemo: true,
};

export const DEMO_KPI_METRICS = [
  { label: 'Total Companies', value: '6', note: 'SAMPLE DATA' },
  { label: 'Total Contacts', value: '12', note: 'SAMPLE DATA' },
  { label: 'Total Leads', value: '8', note: 'SAMPLE DATA' },
  { label: 'High Intent Accounts', value: '3', note: 'Score 70–100' },
  { label: 'Active Campaigns', value: '2', note: 'SAMPLE DATA' },
  { label: 'Converted Leads', value: '3', note: 'SAMPLE DATA' },
  { label: 'Conversion Rate', value: '37.5%', note: 'SAMPLE DATA' },
  { label: 'Revenue Pipeline', value: '$185,000', note: 'SAMPLE DATA' },
];

export const DEMO_COMPANIES = [
  {
    id: 'demo-co-1',
    name: 'ABC Jewellery Pvt Ltd',
    industry: 'Jewellery',
    location: 'Mumbai, India',
    companySize: 'Large',
    intentScore: 80,
    status: 'Prospect',
  },
  {
    id: 'demo-co-2',
    name: 'Royal Kundan Exports',
    industry: 'Jewellery',
    location: 'Jaipur, India',
    companySize: 'Medium',
    intentScore: 72,
    status: 'Prospect',
  },
  {
    id: 'demo-co-3',
    name: 'Shree Diamond House',
    industry: 'Gems & Diamonds',
    location: 'Surat, India',
    companySize: 'Medium',
    intentScore: 55,
    status: 'Customer',
  },
  {
    id: 'demo-co-4',
    name: 'Zaveri Wholesale Mart',
    industry: 'Jewellery',
    location: 'Delhi, India',
    companySize: 'Small',
    intentScore: 25,
    status: 'Prospect',
  },
];

export const DEMO_CONTACTS = [
  {
    id: 'demo-ct-1',
    name: 'Rahul Sharma',
    designation: 'CEO',
    company: 'ABC Jewellery Pvt Ltd',
    email: 'rahul.sharma@example.com',
  },
  {
    id: 'demo-ct-2',
    name: 'Amit Verma',
    designation: 'Marketing Manager',
    company: 'ABC Jewellery Pvt Ltd',
    email: 'amit.verma@example.com',
  },
  {
    id: 'demo-ct-3',
    name: 'Priya Patel',
    designation: 'IT Manager',
    company: 'Royal Kundan Exports',
    email: 'priya.patel@example.com',
  },
  {
    id: 'demo-ct-4',
    name: 'Neha Kapoor',
    designation: 'Operations Head',
    company: 'Shree Diamond House',
    email: 'neha.kapoor@example.com',
  },
];

export const DEMO_LEADS = [
  {
    id: 'demo-ld-1',
    title: 'Jewellery ERP Suite — Multi-Branch',
    company: 'ABC Jewellery Pvt Ltd',
    stage: 'Proposal',
    value: '$65,000',
  },
  {
    id: 'demo-ld-2',
    title: 'Inventory & Hallmarking Module',
    company: 'Royal Kundan Exports',
    stage: 'Qualified',
    value: '$45,000',
  },
  {
    id: 'demo-ld-3',
    title: 'Diamond Accounting ERP Upgrade',
    company: 'Shree Diamond House',
    stage: 'Converted',
    value: '$50,000',
  },
  {
    id: 'demo-ld-4',
    title: 'Retail Billing POS Pilot',
    company: 'Zaveri Wholesale Mart',
    stage: 'New',
    value: '$25,000',
  },
];

export const DEMO_CAMPAIGNS = [
  {
    id: 'demo-cp-1',
    name: 'Jewellery ERP High-Intent India',
    criteria: 'Jewellery • India • Intent >= 60',
    status: 'Active',
    targetedCompanies: 4,
    enquiries: 3,
    conversionRate: '50%',
  },
  {
    id: 'demo-cp-2',
    name: 'Mumbai Retail ERP Outreach',
    criteria: 'Jewellery • Mumbai • Medium/Large',
    status: 'Completed',
    targetedCompanies: 3,
    enquiries: 2,
    conversionRate: '33%',
  },
];

export const DEMO_LEAD_STAGE_BREAKDOWN = [
  { stage: 'New', count: 2, percent: 25 },
  { stage: 'Qualified', count: 2, percent: 25 },
  { stage: 'Proposal', count: 1, percent: 13 },
  { stage: 'Converted', count: 3, percent: 37 },
];
