import { readConfig } from "./config.js";
import { createApiServer } from "./server.js";

const config = readConfig();
const server = createApiServer();

server.on("error", (error: NodeJS.ErrnoException) => {
  console.error(`EMUQOR API failed to start: ${error.message}`);
  process.exitCode = 1;
});

server.listen(config.port, config.host, () => {
  console.info(`EMUQOR API listening on http://${config.host}:${config.port}`);
});
