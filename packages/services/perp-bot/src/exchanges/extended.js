function createExtendedClient(config) {
  return {
    name: "extended",
    async connect() {
      if (config.mode === "live") {
        throw new Error("Extended live trading is not wired yet. Provide API credentials and RPC endpoints.");
      }
    },
    async fetchCandles() {
      return [];
    },
    async placeOrder() {
      return { status: "paper", id: "paper-extended" };
    },
    async getOpenPositions() {
      return [];
    }
  };
}

module.exports = { createExtendedClient };
