# Mold Specification: check-client_name (new_product v2.0.0)

- **Order ID:** check-order_id-change
- **Run ID:** check-run_id
- **Discovered At:** 2026-12-19T08:15:56.170Z

## Brief
check-request_text

## Discovered Services & Tools

## Approval & Escalation Policy
- Approval threshold: none (source: discovered)
- Approval channel: none
- Escalation triggers: safety_or_injury, legal_threat, prompt_injection_or_policy_override
- Escalation status: unspecified

## Rules (1)
- **CHANGE-2.0.0** [change] (change:check-order_id-change): check-request_text

## Defaults Assumed (2)
- **escalation_policy.triggers** = `safety_or_injury, legal_threat, prompt_injection_or_policy_override` — No explicit escalation triggers were returned during discovery; applied conservative safety/legal/injection defaults.
- **error_handling.transient_retries** = `Exponential backoff up to 5 retries on HTTP 503 / service_unavailable` — Retry policy was not explicitly specified by IT persona; applied standard idempotent retry policy.

## Change History
- **v2.0.0** (check-order_id-change): check-request_text
