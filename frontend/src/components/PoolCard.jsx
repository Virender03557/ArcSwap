import "./components.css";

export default function PoolCard({
  ethReserve,
  tokenReserve,
}) {

  const rate =
    Number(ethReserve) > 0
      ? (
          Number(tokenReserve) /
          Number(ethReserve)
        ).toFixed(2)
      : "0";

  return (

    <div className="info-card dex-card">

      <h2>🏦 Pool</h2>

      <div className="info-row">
        <span>ETH Reserve</span>
        <strong>{ethReserve}</strong>
      </div>

      <div className="info-row">
        <span>ARC Reserve</span>
        <strong>{tokenReserve}</strong>
      </div>

      <div className="info-row">
        <span>Rate</span>
        <strong>{rate} ARC/ETH</strong>
      </div>

    </div>

  );

}