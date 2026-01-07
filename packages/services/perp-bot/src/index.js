const fs = require("fs");
const path = require("path");
const { createExtendedClient } = require("./exchanges/extended");
const { createVariationalClient } = require("./exchanges/variational");
const { runRangeStrategy } = require("./strategy/rangeStrategy");

const CONFIG_PATH = process.env.BOT_CONFIG || path.join(__dirname, "..", "config.example.json");

function loadConfig() {
  const raw = fs.readFileSync(CONFIG_PATH, "utf-8");
  return JSON.parse(raw);
}

function selectExchangeClient(config) {
  if (config.exchange === "extended") {
    return createExtendedClient(config);
  }
  if (config.exchange === "variational") {
    return createVariationalClient(config);
  }
  throw new Error(`Unsupported exchange: ${config.exchange}`);
}

async function main() {
  const config = loadConfig();
  const client = selectExchangeClient(config);

  await client.connect();
  await runRangeStrategy({ client, config });
}

main().catch((error) => {
  console.error("Perp bot failed:", error);
  process.exit(1);
});
