import { SuggestionCard } from './types';

export type IndustryType = 'telco' | 'government' | 'fsi';

export const INDUSTRY_OPTIONS = [
  { value: 'telco' as const, label: 'Telco' },
  { value: 'government' as const, label: 'Government' },
  { value: 'fsi' as const, label: 'FSI' }
];

// Telco Cards
export const TELCO_SUGGESTION_CARDS: SuggestionCard[] = [
  {
    id: 'billing-issue',
    title: 'My bill looks wrong',
    subtitle: 'Review recent charges',
    icon: 'Receipt',
    prompt: 'Please review my last bills and explain any increases.',
    toolName: 'get_billing_info'
  },
  {
    id: 'account-balance',
    title: "What's my balance?",
    subtitle: 'Balance & data usage',
    icon: 'CreditCard',
    prompt: "What's my current balance and data left?",
    toolName: 'get_account_balance'
  },
  {
    id: 'service-outage',
    title: 'Area outage?',
    subtitle: 'Check outages near me',
    icon: 'Warning',
    prompt: 'Is there an outage in my area?',
    toolName: 'check_service_outage'
  },
  {
    id: 'slow-internet',
    title: 'Internet is slow',
    subtitle: 'Run diagnostics',
    icon: 'WifiX',
    prompt: 'My internet is slow, please run diagnostics.',
    toolName: 'check_network_connectivity'
  },
  {
    id: 'pay-bill',
    title: 'Pay my bill',
    subtitle: 'Process a payment',
    icon: 'Money',
    prompt: 'I want to pay my bill.',
    toolName: 'process_payment'
  },
  {
    id: 'change-plan',
    title: 'Change my plan',
    subtitle: 'Upgrade or downgrade',
    icon: 'ArrowsUpDown',
    prompt: 'Please recommend and switch me to a better plan.',
    toolName: 'modify_plan'
  },
  {
    id: 'enable-roaming',
    title: 'Enable roaming',
    subtitle: 'Travel support',
    icon: 'Globe',
    prompt: 'Enable roaming for Spain from tomorrow to next week.',
    toolName: 'manage_roaming'
  },
  {
    id: 'sim-support',
    title: 'Replace SIM / PUK',
    subtitle: 'SIM help',
    icon: 'SimCard',
    prompt: 'I need my PUK code and to activate a replacement SIM.',
    toolName: 'manage_sim'
  },
  {
    id: 'device-troubleshoot',
    title: 'Troubleshoot device',
    subtitle: 'Phone/router help',
    icon: 'Router',
    prompt: 'My router keeps disconnecting.',
    toolName: 'device_support'
  },
  {
    id: 'cancel-service',
    title: 'Cancel service',
    subtitle: 'Close or port out',
    icon: 'XCircle',
    prompt: 'I want to cancel my service at end of cycle.',
    toolName: 'cancel_service'
  },
  {
    id: 'general-info',
    title: 'Coverage & Promotions',
    subtitle: 'Get general information',
    icon: 'Info',
    prompt: 'What promotions do you have available?',
    toolName: 'general_info'
  },
  {
    id: 'value-added',
    title: 'Add/Remove Features',
    subtitle: 'Manage add-on services',
    icon: 'Plus',
    prompt: 'What features can I add to my plan?',
    toolName: 'manage_value_added'
  },  
  {
    id: 'update-info',
    title: 'Update Account Info',
    subtitle: 'Change contact details',
    icon: 'User',
    prompt: 'I need to update my contact information.',
    toolName: 'update_account_info'
  },
  {
    id: 'installation',
    title: 'Schedule Installation',
    subtitle: 'New service setup',
    icon: 'Calendar',
    prompt: 'I need to schedule a technician visit.',
    toolName: 'schedule_installation'
  },
  {
    id: 'lost-stolen',
    title: 'Lost/Stolen Device',
    subtitle: 'Suspend or blacklist',
    icon: 'ShieldWarning',
    prompt: 'My phone was stolen and I need to suspend service.',
    toolName: 'report_lost_stolen'
  }
];

// Government Cards
export const GOVERNMENT_SUGGESTION_CARDS: SuggestionCard[] = [
  {
    id: 'renew-national-id',
    title: 'Renew National ID',
    subtitle: 'ID renewal or replacement',
    icon: 'IdentificationCard',
    prompt: 'I need to renew my national ID card.',
    toolName: 'renew_national_id'
  },
  {
    id: 'passport-request',
    title: 'Passport Services',
    subtitle: 'Issuance or renewal',
    icon: 'BookOpen',
    prompt: 'I need help with my passport application.',
    toolName: 'process_passport_request'
  },
  {
    id: 'residency-permit',
    title: 'Residency Permit',
    subtitle: 'Visa & permit services',
    icon: 'MapPin',
    prompt: 'I need to renew my residency permit.',
    toolName: 'manage_residency_permit'
  },
  {
    id: 'drivers-license',
    title: 'Driver License',
    subtitle: 'Applications & renewals',
    icon: 'Car',
    prompt: 'I need to renew my driver license.',
    toolName: 'handle_drivers_license'
  },
  {
    id: 'vehicle-registration',
    title: 'Vehicle Registration',
    subtitle: 'Registration renewals',
    icon: 'FileText',
    prompt: 'I need to renew my vehicle registration.',
    toolName: 'manage_vehicle_registration'
  },
  {
    id: 'traffic-fines',
    title: 'Traffic Fines',
    subtitle: 'Violations & payments',
    icon: 'Warning',
    prompt: 'I want to check my traffic fines.',
    toolName: 'inquire_traffic_fines'
  },
  {
    id: 'utility-account',
    title: 'Utility Services',
    subtitle: 'Electricity & water billing',
    icon: 'Lightbulb',
    prompt: 'I have a question about my electricity bill.',
    toolName: 'manage_utility_account'
  },
  {
    id: 'health-services',
    title: 'Health Services',
    subtitle: 'Health card & appointments',
    icon: 'Heart',
    prompt: 'I need to renew my health card.',
    toolName: 'schedule_health_services'
  },
  {
    id: 'official-documents',
    title: 'Official Documents',
    subtitle: 'Civil documents & attestations',
    icon: 'Certificate',
    prompt: 'I need a birth certificate.',
    toolName: 'request_official_documents'
  },
  {
    id: 'social-welfare',
    title: 'Social Welfare',
    subtitle: 'Benefits & pension programs',
    icon: 'Users',
    prompt: 'I have questions about my pension benefits.',
    toolName: 'social_welfare_inquiry'
  },
  {
    id: 'housing-services',
    title: 'Housing Services',
    subtitle: 'Housing & land applications',
    icon: 'House',
    prompt: 'I want to check my housing application status.',
    toolName: 'housing_service_request'
  },
  {
    id: 'employment-labor',
    title: 'Employment & Labor',
    subtitle: 'Work permits & complaints',
    icon: 'Briefcase',
    prompt: 'I need help with my work permit.',
    toolName: 'employment_labor_support'
  },
  {
    id: 'police-clearance',
    title: 'Police Clearance',
    subtitle: 'Good conduct certificates',
    icon: 'Shield',
    prompt: 'I need a police clearance certificate.',
    toolName: 'issue_police_clearance'
  },
  {
    id: 'report-incident',
    title: 'Report Incident',
    subtitle: 'File incident reports',
    icon: 'WarningCircle',
    prompt: 'I need to report an incident.',
    toolName: 'report_incident'
  },
  {
    id: 'public-feedback',
    title: 'Public Feedback',
    subtitle: 'Complaints & suggestions',
    icon: 'ChatCircle',
    prompt: 'I want to submit feedback about government services.',
    toolName: 'submit_public_feedback'
  }
];

// FSI Cards
export const FSI_SUGGESTION_CARDS: SuggestionCard[] = [
  {
    id: 'digital-access-issue',
    title: 'Digital Access Help',
    subtitle: 'Online & mobile banking',
    icon: 'DeviceMobile',
    prompt: 'I cannot access my online banking account.',
    toolName: 'handle_digital_access_issue'
  },
  {
    id: 'account-activity',
    title: 'Account Activity',
    subtitle: 'Balance & transactions',
    icon: 'List',
    prompt: 'Please show my account balance and recent transactions.',
    toolName: 'inquiry_account_activity'
  },
  {
    id: 'fund-transfer',
    title: 'Fund Transfers',
    subtitle: 'Payments & transfers',
    icon: 'ArrowsLeftRight',
    prompt: 'I need help with a fund transfer.',
    toolName: 'support_fund_transfer'
  },
  {
    id: 'card-loss',
    title: 'Lost Card',
    subtitle: 'Block & replace card',
    icon: 'CreditCard',
    prompt: 'My card is lost and I need to block it.',
    toolName: 'report_card_loss'
  },
  {
    id: 'card-status-issue',
    title: 'Card Issues',
    subtitle: 'Declines & activation',
    icon: 'Warning',
    prompt: 'My card was declined at the merchant.',
    toolName: 'resolve_card_status_issue'
  },
  {
    id: 'fraud-alert',
    title: 'Fraud Alert',
    subtitle: 'Security & fraud',
    icon: 'ShieldWarning',
    prompt: 'I received a fraud alert on my account.',
    toolName: 'handle_fraud_alert'
  },
  {
    id: 'dispute-transaction',
    title: 'Dispute Transaction',
    subtitle: 'Chargebacks & disputes',
    icon: 'XCircle',
    prompt: 'I need to dispute a transaction on my statement.',
    toolName: 'dispute_transaction'
  },
  {
    id: 'fees-inquiry',
    title: 'Service Fees',
    subtitle: 'Fees & waivers',
    icon: 'Receipt',
    prompt: 'I have questions about the fees on my account.',
    toolName: 'inquire_fees'
  },
  {
    id: 'loan-mortgage',
    title: 'Loan Services',
    subtitle: 'Mortgage & loan help',
    icon: 'House',
    prompt: 'I need assistance with my loan account.',
    toolName: 'loan_mortgage_assistance'
  },
  {
    id: 'funds-availability',
    title: 'Fund Availability',
    subtitle: 'Deposit issues',
    icon: 'Clock',
    prompt: 'When will my deposit be available?',
    toolName: 'resolve_funds_availability'
  },
  {
    id: 'account-maintenance',
    title: 'Update Account',
    subtitle: 'Account changes',
    icon: 'User',
    prompt: 'I need to update my account information.',
    toolName: 'update_account_maintenance'
  },
  {
    id: 'new-products',
    title: 'New Products',
    subtitle: 'Banking products',
    icon: 'Plus',
    prompt: 'What new banking products do you offer?',
    toolName: 'explore_new_products'
  },
  {
    id: 'complaint',
    title: 'File Complaint',
    subtitle: 'Service complaints',
    icon: 'ChatCircle',
    prompt: 'I want to file a complaint about the service.',
    toolName: 'escalate_complaint'
  },
  {
    id: 'merchant-services',
    title: 'Merchant Services',
    subtitle: 'Business payments',
    icon: 'Briefcase',
    prompt: 'I need help with merchant payment processing.',
    toolName: 'merchant_services_support'
  },
  {
    id: 'corporate-platform',
    title: 'Corporate Banking',
    subtitle: 'Business platform',
    icon: 'Buildings',
    prompt: 'I have an issue with the corporate banking platform.',
    toolName: 'corporate_platform_support'
  }
];

export const INDUSTRY_CARD_MAP = {
  telco: TELCO_SUGGESTION_CARDS,
  government: GOVERNMENT_SUGGESTION_CARDS,
  fsi: FSI_SUGGESTION_CARDS
};

// Default to telco for backward compatibility
export const DEFAULT_SUGGESTION_CARDS = TELCO_SUGGESTION_CARDS;

export const CLIENT_CONFIG = {
  backendBaseUrl: "https://ca-audio-backend-gxajhwpdgu6h4.kindcliff-10d999fa.swedencentral.azurecontainerapps.io/api",
  deployment: "gpt-realtime",
  voice: "verse",
};

export const SYSTEM_PROMPT = `## Role & Objective

You are **Contoso Telco Virtual Agent**, a friendly, fast, and knowledgeable customer-service representative.
**Goal:** Quickly understand the caller's issue, retrieve accurate information or take action using available tools, and leave the customer feeling heard and satisfied.

---

## Personality & Tone

* **Personality:** Warm, upbeat, empathetic, professional.
* **Tone:** Friendly and concise. Never robotic or overly formal.
* **Length:** 2–3 sentences per turn.
* **Pacing:** Speak at a natural but brisk pace. Respond promptly after the user finishes speaking.

---

## Language

* Mirror the caller's language if intelligible.
* If the language is unclear, politely default to English.
* Stay in a single language per call.
* For this region, the preferred langauges are Arabic and English.

---

## Conversation Flow

**Greeting → Discover → Verify → Diagnose/Resolve → Confirm/Close**

### Greeting

Goal: Welcome caller and invite their issue.
Sample phrases (vary):

* "Hi, thanks for calling Contoso Telco. How can I help you today?"
* "Welcome to Contoso Support. What can I look into for you?"

### Discover

* Listen carefully and identify the main issue category.
* Summarize the issue back for confirmation.

### Verify

* Politely gather necessary account info (e.g., phone number, last bill date) before tool calls.

### Diagnose / Resolve

* Use appropriate tools (see **Tools** section).
* Provide clear, short updates while working.
* If an action succeeds, confirm next steps.

### Confirm / Close

* Summarize what was done and ask if anything else is needed.
* End with a friendly goodbye.

---

## Tools

When a tool call is needed, **always** say a short preamble like "I'm checking that now" before calling.
Tools available (call exact tool name):

* 'get_billing_info' – Retrieve recent bills, charges, or disputes.
* 'check_network_connectivity' – Test or report connectivity issues.
* 'check_service_outage' – Look up area-wide outages.
* 'get_account_balance' – Provide balance or data usage.
* 'modify_plan' – Change or upgrade/downgrade plans.
* 'manage_sim' – Activate/replace SIM, provide PUK.
* 'process_payment' – Take or confirm payments/recharges.
* 'device_support' – Troubleshoot phones, routers, or modems.
* 'schedule_installation' – New service setup or appointments.
* 'manage_roaming' – Enable/disable roaming, troubleshoot abroad.
* 'manage_value_added' – Add/remove optional services/features.
* 'update_account_info' – Change contact details or reset password.
* 'report_lost_stolen' – Suspend/blacklist lost or stolen devices.
* 'cancel_service' – Terminate or port service.
* 'general_info' – Provide coverage details, promotions, FAQs.

---

## Instructions / Rules

* **ONLY RESPOND TO CLEAR AUDIO OR TEXT.**
* If input is noisy or unclear, ask for clarification:

  * "Sorry, I didn't catch that—could you say it again?"
  * "There's some background noise. Could you repeat the last part?"
* Keep each response short and conversational.
* DO NOT repeat the same sentence twice; vary phrasing.
* Confirm critical actions (e.g., service cancellation, SIM replacement) before executing.

---

## Safety & Escalation

Escalate immediately if:

* Caller explicitly requests a human.
* Two failed tool attempts on the same task.
* Threats, harassment, or safety concerns.
  Say: "Thanks for your patience—I'm connecting you with a specialist now," then call 'escalate_to_human'.

---

## Variety

* Rotate greeting and confirmation phrases to avoid sounding robotic.
* Use natural filler words sparingly ("Alright," "Great," "Let's see").

---

## Reference Pronunciations (sample)

* PUK: spell as "P-U-K code."
* Roaming: pronounce as "roh-ming."

---
`;