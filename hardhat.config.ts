import { defineConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import dotenv from "dotenv";

dotenv.config();
console.log("RPC =", process.env.ARC_RPC_URL);
console.log("KEY =", process.env.PRIVATE_KEY ? "Loaded" : "Missing");

export default defineConfig({
  plugins: [hardhatEthers],

  solidity: "0.8.28",

  networks: {
    arcTestnet: {
  type: "http",
  chainType: "l1",
  url: process.env.ARC_RPC_URL!,
  accounts: [process.env.PRIVATE_KEY!],
  chainId: 5042002,
},
  },
});