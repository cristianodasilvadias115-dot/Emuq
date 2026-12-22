export interface ApiConfig {
  host: string;
  port: number;
}

type Environment = Readonly<Record<string, string | undefined>>;

export function readConfig(environment: Environment = process.env): ApiConfig {
  const host = environment.EMUQOR_HOST ?? "127.0.0.1";
  if (host.trim().length === 0) {
    throw new Error("EMUQOR_HOST must not be empty.");
  }

  const portValue = environment.EMUQOR_PORT ?? "3000";
  if (!/^\d+$/.test(portValue)) {
    throw new Error("EMUQOR_PORT must be an integer between 1 and 65535.");
  }

  const port = Number(portValue);
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    throw new Error("EMUQOR_PORT must be an integer between 1 and 65535.");
  }

  return { host, port };
}
