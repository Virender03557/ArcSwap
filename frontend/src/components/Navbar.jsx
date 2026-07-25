import { NavLink } from "react-router-dom";

export default function Navbar({ account, connectWallet }) {
  return (
    <nav className="navbar">
      <div className="logo">
        ⚡ <span>ArcSwap</span>
      </div>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Swap
        </NavLink>

        <NavLink
          to="/liquidity"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Liquidity
        </NavLink>

        <NavLink
          to="/pools"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Pools
        </NavLink>
      </div>

      <button className="wallet-btn" onClick={connectWallet}>
        {account
          ? `${account.slice(0, 6)}...${account.slice(-4)}`
          : "Connect Wallet"}
      </button>
    </nav>
  );
}