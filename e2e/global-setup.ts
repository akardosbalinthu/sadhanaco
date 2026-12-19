import { startMocks } from "./mocks";

export default async function globalSetup() {
  const servers = await startMocks();
  return async () => {
    await Promise.all(servers.map((s) => new Promise((r) => s.close(r))));
  };
}
