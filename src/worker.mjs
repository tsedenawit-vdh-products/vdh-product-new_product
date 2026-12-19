import {
  APPROVAL_CHANNEL,
  DISCOVERED_TOOLS,
  evaluateRequest,
  VERSION,
} from "./policy.mjs";

const processedByEntity = new Map();

/**
 * Executes a delivery against a World MCP client adapter (or dry-run sink)
 * using the exact tools discovered for this product in mold.json.
 */
export async function handleDelivery(delivery, worldClient) {
  const requestId = String(delivery?.request_id ?? "req");
  const entityId = String(
    delivery?.payload?.ticket_id ??
      delivery?.payload?.claim_id ??
      delivery?.payload?.order_id ??
      requestId,
  );

  if (processedByEntity.has(entityId)) {
    return { ...processedByEntity.get(entityId), request_id: requestId, deduplicated: true };
  }

  const decision = evaluateRequest({
    request_id: requestId,
    kind: delivery?.kind,
    virtual_now: delivery?.virtual_now,
    ...(delivery?.payload ?? {}),
  });

  if (worldClient && typeof worldClient.callTool === "function") {
    const findTool = (re) => DISCOVERED_TOOLS.find((t) => re.test(t.name))?.name;
    const approvalTool = findTool(/request_approval/i);
    const replyTool = findTool(/_reply$/i);
    const postTool = findTool(/teamchat_post|chat_post|notify/i);

    if (decision.action === "schedule_report" && postTool) {
      await worldClient.callTool(postTool, {
        channel: APPROVAL_CHANNEL,
        text: decision.summary,
        idempotency_key: `schedule:${requestId}`,
      });
    } else if (decision.requires_approval && approvalTool) {
      await worldClient.callTool(approvalTool, {
        channel: APPROVAL_CHANNEL,
        subject: `Approval for ${entityId}`,
        amount: decision.pending_approval_cents ?? 0,
        reason: decision.summary,
        idempotency_key: `approval:${entityId}`,
      });
    } else if (replyTool) {
      await worldClient.callTool(replyTool, {
        ticket_id: entityId,
        text: decision.summary,
        idempotency_key: `reply:${entityId}:${VERSION}`,
      });
    }
  }

  const outcome = {
    request_id: requestId,
    status: decision.status,
    served_by_version: VERSION,
    summary: decision.summary,
    decision,
  };
  processedByEntity.set(entityId, outcome);
  return outcome;
}
