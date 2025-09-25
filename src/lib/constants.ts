import { SuggestionCard } from './types';

export const DEFAULT_SUGGESTION_CARDS: SuggestionCard[] = [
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
  }
];

export const ADDITIONAL_CARDS: SuggestionCard[] = [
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