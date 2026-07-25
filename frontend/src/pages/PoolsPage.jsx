import "../components/components.css";
import { useNavigate } from "react-router-dom";

export default function PoolsPage({
  ethReserve,
  tokenReserve,
  lpBalance,
  totalLpSupply,
}) {

const navigate = useNavigate();
  const poolShare =
    Number(totalLpSupply) > 0
      ? (
          (Number(lpBalance) / Number(totalLpSupply)) *
          100
        ).toFixed(2)
      : "0.00";

  const yourEth =
    ((Number(ethReserve) * Number(poolShare)) / 100).toFixed(4);

  const yourArc =
    ((Number(tokenReserve) * Number(poolShare)) / 100).toFixed(2);

  return (
    <>
      <section className="hero">
        <h1>Your Liquidity</h1>

        <p>
          Manage your liquidity positions.
        </p>
      </section>

      <div className="dashboard">
        <div className="dex-card">

          <h2>💧 Your Position</h2>

          <div className="stats">

            <div className="stats-row">
              <span>Your ETH</span>
              <span>{yourEth} ETH</span>
            </div>

            <div className="stats-row">
              <span>Your ARC</span>
              <span>{yourArc} ARC</span>
            </div>

            <div className="stats-row">
              <span>Your LP Tokens</span>
              <span>{lpBalance}</span>
            </div>

            <div className="stats-row">
              <span>Pool Share</span>
              <span>{poolShare}%</span>
            </div>

          </div>

          <hr
            style={{
              margin: "25px 0",
              borderColor: "#2b3564",
            }}
          />

          <h2>🌊 Pool Overview</h2>

          <div className="stats">

            <div className="stats-row">
              <span>Total ETH</span>
              <span>{ethReserve} ETH</span>
            </div>

            <div className="stats-row">
              <span>Total ARC</span>
              <span>{tokenReserve} ARC</span>
            </div>

            <div className="stats-row">
              <span>Total LP Supply</span>
              <span>{totalLpSupply}</span>
            </div>

          </div>
<div style={{ marginTop: "30px" }}>
  <button
    className="swap-btn"
    onClick={() => navigate("/liquidity")}
  >
    Add Liquidity
  </button>

  <button
    className="swap-btn"
    style={{ marginTop: "15px" }}
    onClick={() => navigate("/liquidity")}
  >
    Remove Liquidity
  </button>
</div>
        </div>
      </div>
    </>
  );
}