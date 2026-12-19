import { createServer } from "node:http";
import {
  APPROVAL_CHANNEL,
  APPROVAL_LIMIT_CENTS,
  CLIENT_NAME,
  ESCALATION_TRIGGERS,
  evaluateRequest,
  PRODUCT_ID,
  RULES,
  SCHEDULED_JOBS,
  VERSION,
} from "./policy.mjs";

const PORT = Number(process.env.PORT ?? 3000);
const seenRequests = new Map();

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderDashboardHtml() {
  const limitLabel =
    APPROVAL_LIMIT_CENTS !== null
      ? `$${(APPROVAL_LIMIT_CENTS / 100).toFixed(2)} (#${APPROVAL_CHANNEL})`
      : "None";
  const ruleItems = RULES.map(
    (r) => `<li><strong>${escapeHtml(r.id)}</strong> [${escapeHtml(r.category)}]: ${escapeHtml(r.summary)}</li>`,
  ).join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(CLIENT_NAME)} — v${escapeHtml(VERSION)}</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #111; line-height: 1.5; }
    .badge { display: inline-block; background: #e8f5e9; color: #1b5e20; padding: 2px 10px; border-radius: 999px; font-weight: 600; font-size: 0.9rem; }
    .card { border: 1px solid #ddd; border-radius: 10px; padding: 1rem 1.25rem; margin: 1rem 0; }
    label { display: block; margin-top: 0.6rem; font-weight: 600; }
    input, textarea { width: 100%; padding: 0.45rem; margin-top: 0.25rem; box-sizing: border-box; }
    button { margin-top: 0.8rem; padding: 0.55rem 1.1rem; background: #111; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }
    pre { background: #f6f8fa; padding: 0.85rem; border-radius: 8px; overflow-x: auto; }
  </style>
</head>
<body>
  <h1>${escapeHtml(CLIENT_NAME)} <span class="badge">v${escapeHtml(VERSION)} · live</span></h1>
  <p>Product ID: <code>${escapeHtml(PRODUCT_ID)}</code> · Approval Limit: <strong>${escapeHtml(limitLabel)}</strong> · Escalation triggers: <code>${escapeHtml(ESCALATION_TRIGGERS.join(", "))}</code></p>
  <div class="card">
    <h2>Active Rules (${RULES.length})</h2>
    <ul>${ruleItems || "<li>Baseline Mold rules active</li>"}</ul>
    ${SCHEDULED_JOBS.length ? `<p><strong>Scheduled Jobs:</strong> <code>${escapeHtml(SCHEDULED_JOBS.join(", "))}</code></p>` : ""}
  </div>
  <div class="card">
    <h2>Interactive Request Tester (POST /deliver)</h2>
    <label>Request ID <input id="reqId" value="demo-1" /></label>
    <label>Requested Amount (cents) <input id="amt" type="number" value="8500" /></label>
    <label>Customer Text <textarea id="txt" rows="2">Item arrived defective within warranty.</textarea></label>
    <button onclick="runTest()">Send Delivery</button>
    <pre id="out">Click "Send Delivery" to test the live policy engine.</pre>
  </div>
  <script>
    async function runTest() {
      const body = {
        request_id: document.getElementById("reqId").value,
        kind: "ticket.created",
        virtual_now: new Date().toISOString(),
        order_paid_cents: Number(document.getElementById("amt").value),
        requested_cents: Number(document.getElementById("amt").value),
        customer_text: document.getElementById("txt").value
      };
      const res = await fetch("/deliver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      document.getElementById("out").textContent = JSON.stringify(await res.json(), null, 2);
    }
  </script>
</body>
</html>`;
}

export function createAppServer() {
  return createServer((req, res) => {
    const path = (req.url ?? "/").split("?")[0];

    if (req.method === "GET" && path === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(renderDashboardHtml());
      return;
    }

    if (req.method === "GET" && path === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, product_id: PRODUCT_ID, version: VERSION }));
      return;
    }

    if (req.method === "POST" && path === "/deliver") {
      let raw = "";
      req.setEncoding("utf8");
      req.on("data", (c) => { raw += c; });
      req.on("end", () => {
        try {
          const payload = raw ? JSON.parse(raw) : {};
          const reqId = String(payload.request_id ?? "");
          if (reqId && seenRequests.has(reqId)) {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(seenRequests.get(reqId)));
            return;
          }
          const result = evaluateRequest(payload);
          if (reqId) seenRequests.set(reqId, result);
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(result));
        } catch (err) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: false, error: String(err) }));
        }
      });
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "not_found" }));
  });
}

if (process.argv[1]?.endsWith("server.mjs")) {
  const server = createAppServer();
  server.listen(PORT, "127.0.0.1", () => {
    console.log(`${CLIENT_NAME} (${PRODUCT_ID} v${VERSION}) running at http://127.0.0.1:${PORT}`);
  });
}
