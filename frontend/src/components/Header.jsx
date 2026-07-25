import "./components.css";
import Slider from "./Slider";

export default function Header({
  account,
  loading,
  connectWallet,
}) {
  return (
    <header className="header">

      <div>
        <h1 className="logo">
          ⚡ ArcSwap
        </h1>

        <p className="subtitle">
          Decentralized Exchange on ARC
        </p>
      </div>

      <div className="wallet-section">

        {account && (
          <div className="wallet-pill">
            {account.slice(0,6)}...
            {account.slice(-4)}
          </div>
        )}

        <button
          className="connect-button"
          onClick={connectWallet}
          disabled={loading}
        >
          {account
            ? "🟢 Connected"
            : "Connect Wallet"}
        </button>

      </div>

    </header>
  );
}