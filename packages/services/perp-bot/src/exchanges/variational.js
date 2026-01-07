function createVariationalClient(config) {
  return {
    name: "variational",
    async connect() {
      if (config.mode === "live") {
        throw new Error("Variational live trading is not wired yet. Provide API credentials and RPC endpoints.");
      }
    },
    async fetchCandles() {
      return [];
    },
    async placeOrder() {
      return { status: "paper", id: "paper-variational" };
    },
    async getOpenPositions() {
      return [];
    }
  };
}

module.exports = { createVariationalClient };
