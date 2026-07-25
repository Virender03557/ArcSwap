import "./components.css";
import Slider from "./Slider";

export default function LiquidityCard({
  tokenAmount,
  setTokenAmount,
  ethAmount,
  setEthAmount,
  ethReserve,
tokenReserve,
  lpAmount,
  setLpAmount,
  lpBalance,
  removePercent,
  setRemovePercent,
  loading,
  account,
  approveTokens,
  addLiquidity,
  removeLiquidity,
}) {
const removeRatio =
  Number(lpBalance) > 0
    ? Number(lpAmount) / Number(lpBalance)
    : 0;

const ethReceived = (
  Number(ethReserve) * removeRatio
).toFixed(4);

const arcReceived = (
  Number(tokenReserve) * removeRatio
).toFixed(2);

  return (
    <div className="dex-card liquidity-card">
      <h2>💧 Liquidity</h2>

      <div className="swap-box">

        <label>ETH Amount</label>

        <div className="token-input">
          <input
            type="number"
            placeholder="0.00"
            value={ethAmount}
            onChange={(e) => setEthAmount(e.target.value)}
          />
        </div>

        <label>USDC Amount</label>

        <div className="token-input">
          <input
            type="number"
            placeholder="0.00"
            value={tokenAmount}
            onChange={(e) => setTokenAmount(e.target.value)}
          />
        </div>

        <button
          className="swap-btn"
          onClick={approveTokens}
          disabled={loading || !account || !tokenAmount}
        >
          Approve USDC
        </button>

        <button
          className="swap-btn"
          onClick={addLiquidity}
          disabled={
            loading ||
            !account ||
            !ethAmount ||
            !tokenAmount
          }
        >
          {loading ? "Adding..." : "Add Liquidity"}
        </button>

        <div className="stats"></div>

        <label>LP Tokens</label>

<div className="token-input lp-token-box">

  <input
    type="number"
    placeholder="0.00"
    value={lpAmount}
    onChange={(e) => setLpAmount(e.target.value)}
  />

  <div className="lp-balance">

    <span>
      Balance: {Number(lpBalance).toFixed(4)}
    </span>

    <button
      type="button"
      className="max-chip"
      onClick={() => {
        setRemovePercent(100);
        setLpAmount(Number(lpBalance).toFixed(4));
      }}
    >
      MAX
    </button>

  </div>

</div>

        <Slider
  value={removePercent}
  onChange={(percent) => {
    setRemovePercent(percent);

    setLpAmount(
      ((Number(lpBalance) * percent) / 100).toFixed(4)
    );
  }}
/>

<div className="percent-chips">

  {[25, 50, 75, 100].map((percent) => (
    <button
      key={percent}
      type="button"
      className={`percent-chip ${
        removePercent === percent ? "active" : ""
      }`}
      onClick={() => {
        setRemovePercent(percent);

        setLpAmount(
          ((Number(lpBalance) * percent) / 100).toFixed(4)
        );
      }}
    >
      {percent === 100 ? "MAX" : `${percent}%`}
    </button>
  ))}

</div>
<div className="receive-card">

  <h4>You will receive</h4>

  <div className="receive-row">
    <span>Ξ ETH</span>
    <span>{ethReceived}</span>
  </div>

  <div className="receive-row">
    <span>💵 USDC</span>
    <span>{arcReceived}</span>
  </div>

</div>

        <button
          className="swap-btn"
          onClick={removeLiquidity}
          disabled={loading || !account || !lpAmount}
        >
          {loading ? "Removing..." : "Remove Liquidity"}
        </button>

      </div>
    </div>
  );
}