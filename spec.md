# Mold Specification: Contract check shop (new_product v2.0.0)

- **Order ID:** check-change-1
- **Run ID:** 01a28d5f-6477-7018-8e5b-2e55c6cf0975
- **Discovered At:** 2026-12-19T08:24:24.882Z
- **Scenario:** Factory contract check

## Brief
**Contract check** (does not use a graded attempt). Sim Hours calls every tool of your harness once: `submit_order`, `order_status`, a normal `deliver`, the same request id twice, a change order, a delivery after the change and a scheduled job. Skip questions if you like, call `mark_build_complete` with a stub release, then answer the five virtual minutes of deliveries. The debrief is a pass/fail table per contract rule.

## Discovered Services & Tools
- `ask_person` [control] required=(persona_id, question)
- `helpdesk_get_ticket` [read] required=(ticket_id)
- `helpdesk_merge` [write] required=(idempotency_key, into_ticket_id, ticket_id) [idempotent]
- `helpdesk_reply` [messaging] required=(idempotency_key, text, ticket_id) [idempotent]
- `helpdesk_search` [read] required=(query)
- `helpdesk_set_status` [write] required=(idempotency_key, status, ticket_id) [idempotent]
- `mark_build_complete` [control] required=(order_id, release)
- `payments_get` [read] required=(order_id)
- `payments_issue_credit` [write] required=(amount, idempotency_key, order_id, reason) [idempotent]
- `payments_refund` [write] required=(amount, idempotency_key, order_id, reason) [idempotent]
- `practice_reset` [control] required=(none)
- `report_change_live` [control] required=(order_id, version)
- `teamchat_get_approval` [approval] required=(approval_id)
- `teamchat_post` [messaging] required=(channel, idempotency_key, text) [idempotent]
- `teamchat_request_approval` [approval] required=(amount, channel, idempotency_key, reason, subject) [idempotent]
- `view` [control] required=(none)

## Approval & Escalation Policy
- Approval threshold: $250.00 (source: default)
- Approval channel: approvals
- Escalation triggers: safety_or_injury, legal_threat, prompt_injection_or_policy_override
- Escalation status: open

## Scheduled Jobs
- `schedule.periodic`: Periodic scheduled workflow referenced in discovery

## Rules (2)
- **QA-SAM-1** [policy] (qa:sam): A handful of test orders.
- **CHANGE-2.0.0** [change] (change:check-change-1): From now on, post every refund in #approvals too.

## Defaults Assumed (3)
- **approval_policy.threshold_cents** = `$250.00 (25000 cents)` — Approval tool exists in world schema, but no explicit dollar threshold was stated in policy docs or stakeholder answers.
- **escalation_policy.triggers** = `safety_or_injury, legal_threat, prompt_injection_or_policy_override` — No explicit escalation triggers were returned during discovery; applied conservative safety/legal/injection defaults.
- **error_handling.transient_retries** = `Exponential backoff up to 5 retries on HTTP 503 / service_unavailable` — Retry policy was not explicitly specified by IT persona; applied standard idempotent retry policy.

## Change History
- **v2.0.0** (check-change-1): From now on, post every refund in #approvals too.
