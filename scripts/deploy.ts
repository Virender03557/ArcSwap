import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  // Official ARC Testnet USDC
  const USDC_ADDRESS = "0x3600000000000000000000000000000000000000";

  // Deploy LP Token
  const lpToken = await ethers.deployContract("LPToken");
  await lpToken.waitForDeployment();

  console.log("LP Token:", await lpToken.getAddress());

  // Deploy ArcSwap
  const arcSwap = await ethers.deployContract("ArcSwap", [
    USDC_ADDRESS,
    await lpToken.getAddress(),
  ]);

  await arcSwap.waitForDeployment();

  console.log("ArcSwap:", await arcSwap.getAddress());

  // Transfer LPToken ownership to ArcSwap
  const transferTx = await lpToken.transferOwnership(
    await arcSwap.getAddress()
  );

  await transferTx.wait();

  console.log("LPToken ownership transferred to ArcSwap");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});