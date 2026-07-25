import { useState } from "react";
import "./components.css";

export default function SwapCard({
  swapEthAmount,
  setSwapEthAmount,
  swapTokenAmount,
  setSwapTokenAmount,
  ethQuote,
  tokenQuote,
  getEthQuote,
  getTokenQuote,
  priceImpact,
slippage,
setSlippage,
loading,
  account,
  swapEthForTokens,
  swapTokensForEth,
}) {
  const [direction, setDirection] = useState("ETH_TO_ARC");

const [showTokenModal, setShowTokenModal] = useState(false);
const [showSettings, setShowSettings] = useState(false);

  const minArc = ethQuote
    ? (Number(ethQuote) * (1 - Number(slippage) / 100)).toFixed(2)
    : "0.00";

  const minEth = tokenQuote
    ? (Number(tokenQuote) * (1 - Number(slippage) / 100)).toFixed(4)
    : "0.0000";

  const isEth = direction === "ETH_TO_ARC";
  const exchangeRate = isEth
  ? (
      ethQuote && Number(swapEthAmount) > 0
        ? Number(ethQuote) / Number(swapEthAmount)
        : 0
    ).toFixed(2)
  : (
      tokenQuote && Number(swapTokenAmount) > 0
        ? Number(tokenQuote) / Number(swapTokenAmount)
        : 0
    ).toFixed(6);

  return (
    <div className="dex-card swap-card">
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  }}
>
  <h2 style={{ margin: 0 }}>Swap</h2>

  <button
  className="settings-btn"
  onClick={() => setShowSettings(true)}
>
  ⚙️
</button>
</div>

      <div className="swap-box">

        <label>From</label>

        <div className="token-input">

          <input
            type="number"
            placeholder="0.00"
            value={isEth ? swapEthAmount : swapTokenAmount}
            onChange={(e) => {
              if (isEth) {
                setSwapEthAmount(e.target.value);
                getEthQuote(e.target.value);
              } else {
                setSwapTokenAmount(e.target.value);
                getTokenQuote(e.target.value);
              }
            }}
          />

          <button
  className="token-chip"
  type="button"
  onClick={() => setShowTokenModal(true)}
>
  ▼ {isEth ? "ETH" : "USDC"}
</button>
        </div>

        <button
  className="switch-btn"
  type="button"
  onClick={() => {
    setDirection(isEth ? "ARC_TO_ETH" : "ETH_TO_ARC");

    setSwapEthAmount("");
    setSwapTokenAmount("");
    getEthQuote("");
    getTokenQuote("");
  }}
>
  ⇅
</button>

        <label>To</label>

        <div className="token-input">

          <div
  style={{
    flex: 1,
    fontSize: "30px",
    fontWeight: 700,
    color: "white",
  }}
>
            {isEth
              ? (ethQuote || "0.00")
              : (tokenQuote || "0.0000")}
          </div>

          <button
  className="token-chip"
  disabled
>
  {isEth ? "USDC" : "ETH"}
</button>

        </div>

        <div className="stats">

<div className="stats-row">
  <span>Exchange Rate</span>
  <span>
    {isEth
      ? `1 ETH = ${exchangeRate} USDC`
      : `1 USDC = ${exchangeRate} ETH`}
  </span>
</div>
          {isEth && (
            <div className="stats-row">
              <span>Price Impact</span>
              <span>{priceImpact}%</span>
            </div>
          )}

          <div className="stats-row">
            <span>Slippage</span>
            <span>{slippage}%</span>
          </div>

          <div className="stats-row">
            <span>Minimum Received</span>
            <span>{isEth ? `${minArc} ARC` : `${minEth} ETH`}</span>
          </div>

        </div>

        <button
          className="swap-btn"
          disabled={
            loading ||
            !account ||
            (
              isEth
                ? !swapEthAmount
                : !swapTokenAmount
            )
          }
          onClick={() => {
            if (isEth) {
              swapEthForTokens();
            } else {
              swapTokensForEth();
            }
          }}
        >
          {loading ? "Swapping..." : "Swap"}
        </button>

           </div>
{showSettings && (
  <div
    className="token-modal-overlay"
    onClick={() => setShowSettings(false)}
  >
    <div
      className="token-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="token-modal-header">
        <h3>Swap Settings</h3>

        <button onClick={() => setShowSettings(false)}>
          ✕
        </button>
      </div>

      <p style={{ color: "#9aa6d1", marginBottom: "12px" }}>
        Slippage Tolerance
      </p>

      <div className="slippage-buttons">
        {[0.1, 0.5, 1].map((value) => (
          <button
            key={value}
            className={
              Number(slippage) === value
                ? "slippage-chip active"
                : "slippage-chip"
            }
            onClick={() => setSlippage(value)}
          >
            {value}%
          </button>
        ))}

        <input
  className="slippage-input"
  type="number"
  min="0"
  max="100"
  step="0.1"
  value={slippage}
  onChange={(e) => setSlippage(e.target.value)}
/>
      </div>
    </div>
  </div>
)}

      {showTokenModal && (
  <div
    className="token-modal-overlay"
    onClick={() => setShowTokenModal(false)}
  >
    <div
      className="token-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="token-modal-header">
        <h3>Select Token</h3>

        <button onClick={() => setShowTokenModal(false)}>
          ✕
        </button>
      </div>

      <input
        className="token-search"
        placeholder="Search token..."
      />

      <button
  className="token-option"
  onClick={() => {
    setDirection("ETH_TO_ARC");

    setSwapEthAmount("");
    setSwapTokenAmount("");

    getEthQuote("");
    getTokenQuote("");

    setShowTokenModal(false);
  }}
>
  Ξ Ethereum
</button>

      <button
  className="token-option"
  onClick={() => {
    setDirection("ARC_TO_ETH");

    setSwapEthAmount("");
    setSwapTokenAmount("");

    getEthQuote("");
    getTokenQuote("");

    setShowTokenModal(false);
  }}
>
  🟣 USDC
</button>

    </div>
  </div>
)}

    </div>
  );
}