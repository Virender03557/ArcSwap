import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  const arcToken = await ethers.deployContract("ArcToken");
  await arcToken.waitForDeployment();

  console.log("ARC Token:", await arcToken.getAddress());

  const arcSwap = await ethers.deployContract("ArcSwap", [
  await arcToken.getAddress(),
]);
  await arcSwap.waitForDeployment();

  console.log("ArcSwap:", await arcSwap.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});