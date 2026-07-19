import { expect } from "chai";
import { network } from "hardhat";

describe("ArcSwap", function () {
  it("Should deploy ArcToken and ArcSwap", async function () {
    const { ethers } = await network.connect();

    const arcToken = await ethers.deployContract("ArcToken");
    await arcToken.waitForDeployment();

    const arcSwap = await ethers.deployContract("ArcSwap", [
      await arcToken.getAddress(),
    ]);
    await arcSwap.waitForDeployment();

    expect(await arcSwap.getOwner()).to.equal(
      await (await ethers.getSigners())[0].getAddress()
    );
  });
});