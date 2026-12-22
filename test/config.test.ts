import assert from "node:assert/strict";
import { test } from "node:test";
import { readConfig } from "../src/config.js";

test("uses a loopback host and default port", () => {
  assert.deepEqual(readConfig({}), { host: "127.0.0.1", port: 3000 });
});

test("reads explicit host and port", () => {
  assert.deepEqual(
    readConfig({ EMUQOR_HOST: "localhost", EMUQOR_PORT: "8080" }),
    { host: "localhost", port: 8080 },
  );
});

test("rejects an invalid port", () => {
  assert.throws(
    () => readConfig({ EMUQOR_PORT: "70000" }),
    /EMUQOR_PORT must be an integer/,
  );
});

test("rejects an empty host", () => {
  assert.throws(() => readConfig({ EMUQOR_HOST: "  " }), /EMUQOR_HOST/);
});
