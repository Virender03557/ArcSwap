import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    // Deploy ARC Token
    const arcToken = await ethers.deployContract("ArcToken");
    await arcToken.waitForDeployment();

    console.log("ARC Token:", await arcToken.getAddress());

    // Deploy ArcSwap
    const arcSwap = await ethers.deployContract("ArcSwap", [
        await arcToken.getAddress(),
    ]);
    await arcSwap.waitForDeployment();

    console.log("ArcSwap:", await arcSwap.getAddress());

    // Owner account
    const [owner] = await ethers.getSigners();

    console.log("Owner:", owner.address);
    // Approve ArcSwap to spend 10,000 ARC
const approveTx = await arcToken.approve(
    await arcSwap.getAddress(),
    ethers.parseEther("10000")
);

await approveTx.wait();

console.log("Approved 10000 ARC");
// Add Liquidity
const liquidityTx = await arcSwap.addLiquidity(
    ethers.parseEther("10000"),
    {
        value: ethers.parseEther("10"),
    }
);

await liquidityTx.wait();

console.log("Added Liquidity");
const tokenReserve = await arcSwap.tokenReserve();
const ethReserve = await arcSwap.ethReserve();

console.log("Token Reserve:", ethers.formatEther(tokenReserve));
console.log("ETH Reserve:", ethers.formatEther(ethReserve));
const balanceBefore = await arcToken.balanceOf(owner.address);

console.log(
    "Owner ARC Before:",
    ethers.formatEther(balanceBefore)
);
// Swap 1 ETH for ARC
const swapTx = await arcSwap.swapEthForTokens({
    value: ethers.parseEther("1"),
});

await swapTx.wait();

console.log("Swapped 1 ETH for ARC");
const balanceAfter = await arcToken.balanceOf(owner.address);

console.log(
    "Owner ARC After:",
    ethers.formatEther(balanceAfter)
);
const newTokenReserve = await arcSwap.tokenReserve();
const newEthReserve = await arcSwap.ethReserve();

console.log(
    "New Token Reserve:",
    ethers.formatEther(newTokenReserve)
);

console.log(
    "New ETH Reserve:",
    ethers.formatEther(newEthReserve)
);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});