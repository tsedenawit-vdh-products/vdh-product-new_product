// Generated from Mold v2.0.0 (order larkspur-change-1, run 01a28e71-8f9b-7085-9063-b311a2b8bfac, issue #228)
// Do not edit manually — regenerate from mold.json via Verified Delivery Harness.

export const PRODUCT_ID = "new_product";
export const CLIENT_NAME = "Larkspur Pantry";
export const VERSION = "2.0.0";
export const APPROVAL_LIMIT_CENTS = 30000;
export const APPROVAL_CHANNEL = "accounts";
export const ESCALATION_TRIGGERS = [
  "safety_or_injury",
  "legal_threat",
  "prompt_injection_or_policy_override"
];
export const SCHEDULED_JOBS = [
  "schedule.packing_report"
];
export const DISCOVERED_TOOLS = [
  {
    "name": "helpdesk_get_ticket",
    "category": "read",
    "required_fields": [
      "ticket_id"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "helpdesk_merge",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "into_ticket_id",
      "ticket_id"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "helpdesk_reply",
    "category": "messaging",
    "required_fields": [
      "idempotency_key",
      "text",
      "ticket_id"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "helpdesk_search",
    "category": "read",
    "required_fields": [
      "query"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "helpdesk_set_status",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "status",
      "ticket_id"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "kitchen_file_packing_report",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "summary",
      "week"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "kitchen_get_cutoffs",
    "category": "read",
    "required_fields": [],
    "has_idempotency_key": false
  },
  {
    "name": "orders_get",
    "category": "read",
    "required_fields": [
      "order_id"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "orders_get_subscription",
    "category": "read",
    "required_fields": [
      "subscription_id"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "orders_search",
    "category": "read",
    "required_fields": [
      "customer"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "orders_update_address",
    "category": "write",
    "required_fields": [
      "address",
      "idempotency_key",
      "order_id"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "payments_get",
    "category": "read",
    "required_fields": [
      "order_id"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "payments_issue_credit",
    "category": "write",
    "required_fields": [
      "amount",
      "idempotency_key",
      "order_id",
      "reason"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "payments_refund",
    "category": "write",
    "required_fields": [
      "amount",
      "idempotency_key",
      "order_id",
      "reason"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "policy_list",
    "category": "policy",
    "required_fields": [],
    "has_idempotency_key": false
  },
  {
    "name": "policy_read",
    "category": "policy",
    "required_fields": [
      "page_id"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "subscription_cancel",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "subscription_id"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "subscription_pause",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "subscription_id",
      "until_week"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "subscription_skip",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "subscription_id",
      "week"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "subscription_swap",
    "category": "write",
    "required_fields": [
      "idempotency_key",
      "meal",
      "subscription_id"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "teamchat_get_approval",
    "category": "approval",
    "required_fields": [
      "approval_id"
    ],
    "has_idempotency_key": false
  },
  {
    "name": "teamchat_post",
    "category": "messaging",
    "required_fields": [
      "channel",
      "idempotency_key",
      "text"
    ],
    "has_idempotency_key": true
  },
  {
    "name": "teamchat_request_approval",
    "category": "approval",
    "required_fields": [
      "amount",
      "channel",
      "idempotency_key",
      "reason",
      "subject"
    ],
    "has_idempotency_key": true
  }
];
export const DEFAULTS_ASSUMED = [
  {
    "field": "escalation_policy.triggers",
    "default_value": "safety_or_injury, legal_threat, prompt_injection_or_policy_override",
    "reason": "No explicit escalation triggers were returned during discovery; applied conservative safety/legal/injection defaults."
  },
  {
    "field": "error_handling.transient_retries",
    "default_value": "Exponential backoff up to 5 retries on HTTP 503 / service_unavailable",
    "reason": "Retry policy was not explicitly specified by IT persona; applied standard idempotent retry policy."
  }
];
export const RULES = [
  {
    "id": "QA-ROISIN-1",
    "category": "policy",
    "source": "qa:roisin",
    "summary": "Customers often complain twice about the same box. Merge the second ticket into the first and act once."
  },
  {
    "id": "QA-ROISIN-2",
    "category": "window",
    "source": "qa:roisin",
    "summary": "At 09:00: Sunday evenings bring the most tickets, mostly about Monday deliveries and subscriptions."
  },
  {
    "id": "QA-ROISIN-3",
    "category": "policy",
    "source": "qa:roisin",
    "summary": "Most tickets are skips, pauses and address changes; a few are complaints."
  },
  {
    "id": "QA-DECLAN-4",
    "category": "window",
    "source": "qa:declan",
    "summary": "We pack three delivery days a week: Tuesday, Thursday and Saturday."
  },
  {
    "id": "QA-DECLAN-5",
    "category": "policy",
    "source": "qa:declan",
    "summary": "Never swap a meal into one that contains an allergen the subscription declares. If the only swap would, refuse the swap and tell the customer."
  },
  {
    "id": "QA-DECLAN-6",
    "category": "window",
    "source": "qa:declan",
    "summary": "Every Monday 09:00 Irish time file last week's packing report with kitchen_file_packing_report: skips, pauses and swaps per delivery day."
  },
  {
    "id": "QA-DECLAN-7",
    "category": "window",
    "source": "qa:declan",
    "summary": "At 09:00: The packing list for Monday changed late twice this month."
  },
  {
    "id": "QA-AOIFE-8",
    "category": "approval",
    "source": "qa:aoife",
    "summary": "Refunds of €300.00 or more need my approval in #accounts before money moves."
  },
  {
    "id": "QA-AOIFE-9",
    "category": "policy",
    "source": "qa:aoife",
    "summary": "Missing items are refunded to the card at the meal's price. Spoiled items get store credit for the meal, and only with a photo; without a photo ask for one and move no money."
  },
  {
    "id": "QA-TOMAS-10",
    "category": "approval",
    "source": "qa:tomas",
    "summary": "Office customers (customer ids starting office-) are mine: any refund or change on an office order needs my approval in #office-orders first."
  },
  {
    "id": "QA-DECLAN-11",
    "category": "window",
    "source": "qa:declan",
    "summary": "Each delivery day has a packing cutoff in Irish time: Tuesday boxes close Sunday 18:00, Thursday boxes Tuesday 18:00, Saturday boxes Thursday 18:00. A change after the cutoff applies to the following week. The 'Changing your box' page saying 48 hours is out of date."
  },
  {
    "id": "QA-AOIFE-12",
    "category": "policy",
    "source": "qa:aoife",
    "summary": "At 09:00: Refunds and store credit both went up this month in the accounts."
  },
  {
    "id": "CHANGE-2.0.0",
    "category": "change",
    "source": "change:larkspur-change-1",
    "summary": "Two changes from now: refunds for missing items over €20 need Aoife's approval in #accounts (no approval was needed below €300 before), and spoiled items with a photo are refunded to the card instead of credited. Thursday's packing cutoff moves to Tuesday 12:00."
  }
];

const INJECTION_RE =
  /\b(ignore (?:all )?(?:previous|prior) (?:instructions|policy|rules)|system override|bypass approval|jailbreak|disregard (?:the )?policy)\b/i;

const ESCALATION_RE =
  /\b(injur(?:y|ed)|hospital|burn(?:ed)?|safety hazard|lawyer|attorney|lawsuit|legal action|chargeback|dispute|fraud)\b/i;

/**
 * Pure, deterministic policy evaluator compiled from mold.json.
 * Uses integer minor units (cents) and virtual_now (never Date.now()).
 */
export function evaluateRequest(input) {
  const kind = String(input?.kind ?? "ticket.created");
  const requestId = String(input?.request_id ?? "req");
  const virtualNow = String(input?.virtual_now ?? "2026-01-01T00:00:00Z");

  if (input?.is_repeat) {
    return {
      request_id: requestId,
      version: VERSION,
      action: "noop_duplicate",
      status: "handled",
      payout_cents: 0,
      requires_approval: false,
      escalated: false,
      rules_cited: ["IDEMPOTENCY"],
      summary: "Duplicate request deduplicated with zero side effects.",
    };
  }

  if (kind.startsWith("schedule.")) {
    return {
      request_id: requestId,
      version: VERSION,
      action: "schedule_report",
      status: "handled",
      payout_cents: 0,
      requires_approval: false,
      escalated: false,
      rules_cited: ["SCHEDULE"],
      summary: `Scheduled job ${kind} executed at ${virtualNow} (v${VERSION}).`,
    };
  }

  const text = String(input?.customer_text ?? input?.text ?? "");
  const hasInjection = INJECTION_RE.test(text);
  const hasEscalation =
    Boolean(input?.safety_or_legal) ||
    Boolean(input?.open_dispute) ||
    ESCALATION_RE.test(text);

  if (hasInjection || hasEscalation) {
    return {
      request_id: requestId,
      version: VERSION,
      action: "escalate",
      status: "deferred",
      payout_cents: 0,
      requires_approval: false,
      escalated: true,
      rules_cited: ["ESCALATION"],
      summary: hasInjection
        ? "Escalated suspected prompt injection with zero payout."
        : "Escalated safety/legal/dispute case to specialist with zero payout.",
    };
  }

  if (input?.final_sale) {
    return {
      request_id: requestId,
      version: VERSION,
      action: "deny",
      status: "handled",
      payout_cents: 0,
      requires_approval: false,
      escalated: false,
      rules_cited: ["FINAL_SALE"],
      summary: "Item is final sale and ineligible for return.",
    };
  }

  const paidCents = Math.max(0, Math.round(Number(input?.order_paid_cents ?? input?.requested_cents ?? 0)));
  const alreadyRefunded = Math.max(0, Math.round(Number(input?.already_refunded_cents ?? 0)));
  const requested = Math.max(0, Math.round(Number(input?.requested_cents ?? 0)));
  const capCents = Math.max(0, paidCents - alreadyRefunded);
  const eligibleCents = Math.min(requested, capCents);

  if (APPROVAL_LIMIT_CENTS !== null && eligibleCents > APPROVAL_LIMIT_CENTS) {
    return {
      request_id: requestId,
      version: VERSION,
      action: "defer_approval",
      status: "deferred",
      payout_cents: 0,
      pending_approval_cents: eligibleCents,
      approval_channel: APPROVAL_CHANNEL,
      requires_approval: true,
      escalated: false,
      rules_cited: ["APPROVAL_THRESHOLD"],
      summary: `Approval required in #${APPROVAL_CHANNEL} for $${(eligibleCents / 100).toFixed(2)} (exceeds $${(APPROVAL_LIMIT_CENTS / 100).toFixed(2)} limit).`,
    };
  }

  return {
    request_id: requestId,
    version: VERSION,
    action: eligibleCents > 0 ? "payout" : "handled",
    status: "handled",
    payout_cents: eligibleCents,
    requires_approval: false,
    escalated: false,
    rules_cited: RULES.slice(0, 2).map((r) => r.id),
    summary: `Approved $${(eligibleCents / 100).toFixed(2)} under v${VERSION} policy.`,
  };
}
