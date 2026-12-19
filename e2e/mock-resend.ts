import { createServer, type Server } from "node:http";

/**
 * Helyi Resend-utánzat a böngészős tesztekhez (RESEND_BASE_URL). A weboldal ide küldi a leveleket, a tesztek a
 * GET /__mails végponton olvassák vissza őket (például a megerősítő linket). Valódi levél nem megy ki.
 */
export type MockMail = { to: string[]; subject: string; html?: string; text?: string };

export const MOCK_RESEND_PORT = 4010;

export function startMockResend(): Promise<Server> {
  const mails: MockMail[] = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      res.setHeader("content-type", "application/json");
      if (req.method === "GET" && req.url === "/__mails") return res.end(JSON.stringify(mails));
      if (req.method === "DELETE" && req.url === "/__mails") {
        mails.length = 0;
        return res.end("[]");
      }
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
  });
  return new Promise((resolve) => server.listen(MOCK_RESEND_PORT, "127.0.0.1", () => resolve(server)));
}
