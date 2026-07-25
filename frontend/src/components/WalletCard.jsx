import "./components.css";

export default function WalletCard({
  balance,
  tokenBalance,
  lpBalance,
}) {
  return (
    <div className="info-card dex-card">

      <h2>💼 Wallet</h2>

      <div className="info-row">
        <span>ETH</span>
        <strong>{balance}</strong>
      </div>

      <div className="info-row">
        <span>ARC</span>
        <strong>{tokenBalance}</strong>
      </div>

      <div className="info-row">
        <span>LP</span>
        <strong>{lpBalance}</strong>
      </div>

    </div>
  );
}