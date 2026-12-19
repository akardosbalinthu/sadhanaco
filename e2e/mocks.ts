import { createServer, type Server } from "node:http";

/**
 * Helyi utánzatok a böngészős tesztekhez: Resend (RESEND_BASE_URL) és Stripe (STRIPE_TEST_API_BASE).
 * Valódi levél és fizetés nem történik. A tesztek a /__mails és a /__sessions végponton olvassák vissza,
 * mit küldött a weboldal.
 */
export type MockMail = { to: string[]; subject: string; html?: string; text?: string };
export type MockSession = { id: string; params: Record<string, string>; paymentIntent: string };

export const MOCK_RESEND_PORT = 4010;
export const MOCK_STRIPE_PORT = 4011;

function readBody(req: import("node:http").IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => resolve(body));
  });
}

function startResend(): Promise<Server> {
  const mails: MockMail[] = [];
  const server = createServer(async (req, res) => {
    const body = await readBody(req);
    res.setHeader("content-type", "application/json");
    if (req.method === "GET" && req.url === "/__mails") return res.end(JSON.stringify(mails));
    if (req.method === "POST" && req.url?.startsWith("/emails")) {
      const parsed = body ? JSON.parse(body) : {};
      const list: Record<string, unknown>[] = Array.isArray(parsed) ? parsed : [parsed];
      const ids = list.map((m) => {
        const to = Array.isArray(m.to) ? (m.to as string[]) : [String(m.to)];
        mails.push({ to, subject: String(m.subject ?? ""), html: m.html as string, text: m.text as string });
        return { id: `mock-${mails.length}` };
      });
      return res.end(JSON.stringify(req.url.startsWith("/emails/batch") ? { data: ids } : ids[0]));
    }
    res.statusCode = 404;
    res.end("{}");
  });
  return new Promise((resolve) => server.listen(MOCK_RESEND_PORT, "127.0.0.1", () => resolve(server)));
}

function startStripe(): Promise<Server> {
  const sessions: MockSession[] = [];
  let n = 0;
  const server = createServer(async (req, res) => {
    const body = await readBody(req);
    const params = Object.fromEntries(new URLSearchParams(body));
    const url = req.url ?? "";
    res.setHeader("content-type", "application/json");
    if (req.method === "GET" && url === "/__sessions") return res.end(JSON.stringify(sessions));
    // A „fizetési oldal”: a teszt csak azt ellenőrzi, hogy a böngésző ide érkezik.
    if (req.method === "GET" && url.startsWith("/pay/")) {
      res.setHeader("content-type", "text/html; charset=utf-8");
      return res.end(`<!doctype html><title>Stripe-utánzat</title><h1>Fizetés: ${url.slice(5)}</h1>`);
    }
    if (req.method === "POST" && url === "/v1/products") {
      return res.end(JSON.stringify({ id: `prod_mock_${++n}`, object: "product", metadata: {} }));
    }
    if (req.method === "POST" && url === "/v1/checkout/sessions") {
      const id = `cs_test_mock_${++n}`;
      const s = { id, params, paymentIntent: `pi_mock_${n}` };
      sessions.push(s);
      return res.end(JSON.stringify({ id, object: "checkout.session", url: `http://127.0.0.1:${MOCK_STRIPE_PORT}/pay/${id}` }));
    }
    const pi = /^\/v1\/payment_intents\/([^/?]+)/.exec(url)?.[1];
    if (req.method === "GET" && pi) {
      const s = sessions.find((x) => x.paymentIntent === pi);
      const metadata = Object.fromEntries(
        Object.entries(s?.params ?? {})
          .filter(([k]) => k.startsWith("payment_intent_data[metadata]["))
          .map(([k, v]) => [k.slice("payment_intent_data[metadata][".length, -1), v]),
      );
      return res.end(JSON.stringify({ id: pi, object: "payment_intent", metadata }));
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ error: { type: "invalid_request_error", message: `Az utánzat nem ismeri: ${req.method} ${url}` } }));
  });
  return new Promise((resolve) => server.listen(MOCK_STRIPE_PORT, "127.0.0.1", () => resolve(server)));
}

export async function startMocks(): Promise<Server[]> {
  return Promise.all([startResend(), startStripe()]);
}
