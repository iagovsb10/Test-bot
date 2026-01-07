const { ema, rsi, atr, fibonacciLevels } = require("../indicators");
const { calculatePositionSize } = require("../risk/positionSizing");

function buildRange(candles, lookback, bufferPct) {
  const slice = candles.slice(-lookback);
  const highs = slice.map((c) => c.high);
  const lows = slice.map((c) => c.low);
  const rangeHigh = Math.max(...highs);
  const rangeLow = Math.min(...lows);
  const buffer = (rangeHigh - rangeLow) * bufferPct;
  return {
    rangeHigh,
    rangeLow,
    upperTrigger: rangeHigh - buffer,
    lowerTrigger: rangeLow + buffer
  };
}

function evaluateSignal({ candles, config }) {
  const closes = candles.map((c) => c.close);
  const fastEma = ema(closes, config.strategy.emaFast);
  const slowEma = ema(closes, config.strategy.emaSlow);
  const rsiValue = rsi(closes, config.strategy.rsiPeriod);
  const range = buildRange(candles, config.strategy.rangeLookback, config.strategy.rangeBufferPct);
  const lastClose = closes[closes.length - 1];
  const fibs = fibonacciLevels(range.rangeLow, range.rangeHigh, config.strategy.fibLevels);

  const trendBias = fastEma && slowEma ? (fastEma > slowEma ? "up" : "down") : "neutral";
  const nearUpper = lastClose >= range.upperTrigger;
  const nearLower = lastClose <= range.lowerTrigger;

  if (nearUpper && rsiValue !== null && rsiValue > config.strategy.rsiOverbought) {
    return { side: "short", range, trendBias, rsiValue, fibs };
  }
  if (nearLower && rsiValue !== null && rsiValue < config.strategy.rsiOversold) {
    return { side: "long", range, trendBias, rsiValue, fibs };
  }
  return null;
}

async function runRangeStrategy({ client, config }) {
  const candles = await client.fetchCandles({
    symbol: config.symbol,
    timeframe: config.timeframes.lower
  });

  if (!candles.length) {
    console.log("No candles returned. Configure exchange data feed.");
    return;
  }

  const signal = evaluateSignal({ candles, config });
  if (!signal) {
    console.log("No trade signal detected.");
    return;
  }

  const atrValue = atr(candles, config.strategy.rsiPeriod) || 0;
  const risk = config.risk;
  const positionUsd = calculatePositionSize({
    balanceUsd: risk.maxPositionUsd,
    maxPositionUsd: risk.maxPositionUsd,
    leverage: risk.maxLeverage
  });

  const orderPayload = {
    symbol: config.symbol,
    side: signal.side,
    leverage: risk.maxLeverage,
    positionUsd,
    stopLoss: atrValue ? atrValue * risk.stopLossAtrMultiplier : null,
    takeProfit: atrValue ? atrValue * risk.takeProfitAtrMultiplier : null
  };

  console.log("Signal:", signal);
  console.log("Order:", orderPayload);

  if (config.mode === "paper") {
    console.log("Paper mode enabled. Order not sent.");
    return;
  }

  await client.placeOrder(orderPayload);
}

module.exports = { runRangeStrategy };
