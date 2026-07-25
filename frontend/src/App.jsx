import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import {
  BrowserProvider,
  Contract,
  formatEther,
  parseEther,
  parseUnits,
  formatUnits,
} from "ethers";

import SwapCard from "./components/SwapCard";
import LiquidityCard from "./components/LiquidityCard";

import SwapPage from "./pages/SwapPage";
import LiquidityPage from "./pages/LiquidityPage";
import PoolsPage from "./pages/PoolsPage";
import ArcSwapArtifact from "./artifacts/contracts/ArcSwap.sol/ArcSwap.json";
import ArcTokenArtifact from "./artifacts/contracts/ArcToken.sol/ArcToken.json";
import LPTokenArtifact from "./artifacts/contracts/LPToken.sol/LPToken.json";

import { ARC_SWAP_ADDRESS } from "./assets/contracts/ArcSwap";
import { ARC_TOKEN_ADDRESS } from "./assets/contracts/ArcToken";
import { LP_TOKEN_ADDRESS } from "./assets/contracts/LPToken";
import Navbar from "./components/Navbar";

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("");
  const [lpBalance, setLpBalance] = useState("");
  const [totalLpSupply, setTotalLpSupply] = useState("");
  const [lpAmount, setLpAmount] = useState("");
  const [removePercent, setRemovePercent] = useState(100);
  const [tokenBalance, setTokenBalance] = useState("");

  const [tokenReserve, setTokenReserve] = useState("");
  const [ethReserve, setEthReserve] = useState("");

  const [ethAmount, setEthAmount] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");

  const [swapEthAmount, setSwapEthAmount] = useState("");
  const [swapTokenAmount, setSwapTokenAmount] = useState("");
  const [ethQuote, setEthQuote] = useState("");
  const [tokenQuote, setTokenQuote] = useState("");
  const [priceImpact, setPriceImpact] = useState("0");
  const [slippage, setSlippage] = useState("0.5");

  const [loading, setLoading] = useState(false);

  async function refreshData(provider, signer, walletAddress) {
  const arcSwap = new Contract(
    ARC_SWAP_ADDRESS,
    ArcSwapArtifact.abi,
    signer
  );

  const arcToken = new Contract(
    ARC_TOKEN_ADDRESS,
    ArcTokenArtifact.abi,
    signer
  );

  const lpToken = new Contract(
    LP_TOKEN_ADDRESS,
    LPTokenArtifact.abi,
    signer
  );

  // Wallet ETH
  const ethBalance = await provider.getBalance(walletAddress);
  setBalance(Number(formatEther(ethBalance)).toFixed(4));

  // Wallet USDC
  const tokenBal = await arcToken.balanceOf(walletAddress);
  setTokenBalance(Number(formatUnits(tokenBal, 6)).toFixed(2));

  console.log("USDC balance OK");

  console.log("Before LP balance");

const lpBal = await lpToken.balanceOf(walletAddress);
console.log("LP balance OK");

setLpBalance(Number(formatEther(lpBal)).toFixed(4));

console.log("Before total supply");

try {
  const totalSupply = await lpToken.totalSupply();

  console.log("Total supply OK");

  setTotalLpSupply(
    Number(formatEther(totalSupply)).toFixed(4)
  );
} catch (err) {
  console.error("TOTAL SUPPLY ERROR:", err);

  alert(
    "totalSupply failed:\n\n" +
      (err.shortMessage || err.message)
  );
}

  // Pool USDC Reserve
  const tokenRes = await arcSwap.tokenReserve();
  setTokenReserve(Number(formatUnits(tokenRes, 6)).toFixed(2));

  // Pool ETH Reserve
  const ethRes = await arcSwap.ethReserve();
  setEthReserve(Number(formatEther(ethRes)).toFixed(4));

  console.log("ETH Reserve:", Number(formatEther(ethRes)));
console.log("USDC Reserve:", Number(formatUnits(tokenRes, 6)));
console.log("LP Balance:", Number(formatEther(lpBal)));

}
  async function getEthQuote(value) {
  try {
    if (!value || Number(value) <= 0) {
      setEthQuote("");
      return;
    }

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const arcSwap = new Contract(
      ARC_SWAP_ADDRESS,
      ArcSwapArtifact.abi,
      signer
    );

    const quote = await arcSwap.quoteEthToToken(
      parseEther(value)
    );

    setEthQuote(
      Number(formatUnits(quote, 6)).toFixed(2)
    );

    const impact =
      Number(ethReserve) > 0
        ? ((Number(value) / Number(ethReserve)) * 100).toFixed(2)
        : "0";

    setPriceImpact(impact);
  } catch (err) {
    setEthQuote("");
  }
}

    async function getTokenQuote(value) {
  try {
    if (!value || Number(value) <= 0) {
      setTokenQuote("");
      return;
    }

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const arcSwap = new Contract(
      ARC_SWAP_ADDRESS,
      ArcSwapArtifact.abi,
      signer
    );

    const quote = await arcSwap.quoteTokenToEth(
      parseUnits(value, 6)
    );

    setTokenQuote(
      Number(formatEther(quote)).toFixed(4)
    );
  } catch (err) {
    console.error(err);
    setTokenQuote("");
  }
}

async function connectWallet() {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
      }

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const accounts = await provider.send(
        "eth_requestAccounts",
        []
      );

      setAccount(accounts[0]);

      await refreshData(provider, signer, accounts[0]);
    } catch (err) {
      alert(err.reason || err.message);
    }
  }

  async function approveTokens() {
    try {
      setLoading(true);

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const arcToken = new Contract(
        ARC_TOKEN_ADDRESS,
        ArcTokenArtifact.abi,
        signer
      );

      const tx = await arcToken.approve(
  ARC_SWAP_ADDRESS,
  parseUnits(tokenAmount, 6)
);

      await tx.wait();

      const accounts = await provider.send(
        "eth_requestAccounts",
        []
      );

      await refreshData(provider, signer, accounts[0]);

      alert("Tokens Approved!");
    } catch (err) {
      alert(err.reason || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addLiquidity() {
  try {
    setLoading(true);

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const arcSwap = new Contract(
      ARC_SWAP_ADDRESS,
      ArcSwapArtifact.abi,
      signer
    );



    // Add Liquidity
const tx = await arcSwap.addLiquidity(
  parseUnits(tokenAmount, 6),
  {
    value: parseEther(ethAmount),
  }
);

await tx.wait();

    const accounts = await provider.send(
      "eth_requestAccounts",
      []
    );

    await refreshData(provider, signer, accounts[0]);

    alert("Liquidity Added Successfully!");
  } catch (err) {
    alert(err.reason || err.message);
  } finally {
    setLoading(false);
  }
}

 async function swapEthForTokens() {
    try {
      setLoading(true);

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const arcSwap = new Contract(
        ARC_SWAP_ADDRESS,
        ArcSwapArtifact.abi,
        signer
      );

      const tx = await arcSwap.swapEthForTokens(
  0,
  {
    value: parseEther(swapEthAmount),
  }
);

      await tx.wait();

      const accounts = await provider.send("eth_requestAccounts", []);
      await refreshData(provider, signer, accounts[0]);

      alert("Swap Successful!");
    } catch (err) {
      alert(err.reason || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function swapTokensForEth() {
  try {
    setLoading(true);

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const arcToken = new Contract(
      ARC_TOKEN_ADDRESS,
      ArcTokenArtifact.abi,
      signer
    );

    const approveTx = await arcToken.approve(
      ARC_SWAP_ADDRESS,
      parseUnits(swapTokenAmount, 6)
    );

    await approveTx.wait();

    const arcSwap = new Contract(
      ARC_SWAP_ADDRESS,
      ArcSwapArtifact.abi,
      signer
    );

    const swapTx = await arcSwap.swapTokensForEth(
      parseUnits(swapTokenAmount, 6),
      0
    );

    await swapTx.wait();

    const accounts = await provider.send(
      "eth_requestAccounts",
      []
    );

    await refreshData(provider, signer, accounts[0]);

    alert("Swap Successful!");
  } catch (err) {
    alert(err.reason || err.message);
  } finally {
    setLoading(false);
  }
}

  async function removeLiquidity() {
  try {
    setLoading(true);

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const arcSwap = new Contract(
      ARC_SWAP_ADDRESS,
      ArcSwapArtifact.abi,
      signer
    );

    const tx = await arcSwap.removeLiquidity(
      parseEther(lpAmount)
    );

    await tx.wait();

    const accounts = await provider.send(
      "eth_requestAccounts",
      []
    );

    await refreshData(provider, signer, accounts[0]);

    alert("Liquidity Removed!");
  } catch (err) {
    alert(err.reason || err.message);
  } finally {
    setLoading(false);
  }
}
const swapProps = {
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
};

const liquidityProps = {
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
};


   return (
    <div className="app">
      <div className="container">

       <Navbar
  account={account}
  connectWallet={connectWallet}
/>

<Routes>
  <Route
    path="/"
    element={
      <SwapPage
        SwapCard={SwapCard}
        swapProps={swapProps}
      />
    }
  />

  <Route
    path="/liquidity"
    element={
      <LiquidityPage
        LiquidityCard={LiquidityCard}
        liquidityProps={liquidityProps}
      />
    }
  />

  <Route
  path="/pools"
  element={
    <PoolsPage
      ethReserve={ethReserve}
      tokenReserve={tokenReserve}
      lpBalance={lpBalance}
      totalLpSupply={totalLpSupply}
    />
  }
/>
</Routes>

{loading && (
  <div
    style={{
      marginTop: 20,
      textAlign: "center",
      fontWeight: "bold",
    }}
  >
    Processing Transaction...
  </div>
)}
      </div>
    </div>
  );
}

export default App;