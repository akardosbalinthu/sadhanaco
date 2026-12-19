import { startMockResend } from "./mock-resend";

export default async function globalSetup() {
  const server = await startMockResend();
  return async () => {
    await new Promise((r) => server.close(r));
  };
}
