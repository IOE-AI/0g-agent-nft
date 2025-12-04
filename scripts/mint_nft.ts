import { ethers, deployments } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Minting with account:", deployer.address);

  // Ensure deployments are loaded
  // await deployments.fixture(["AgentNFT"]);

  const agentNFTDeployment = await deployments.get("AgentNFT");
  const agentNFT = await ethers.getContractAt("AgentNFT", agentNFTDeployment.address);
  console.log("AgentNFT address:", await agentNFT.getAddress());

  const iData = {
    dataDescription: "My First iNFT",
    dataHash: ethers.keccak256(ethers.toUtf8Bytes("My First iNFT Data"))
  };

  console.log("Minting iNFT...");
  const tx = await agentNFT.mint([iData], deployer.address);
  console.log("Mint transaction sent:", tx.hash);

  const receipt = await tx.wait();
  console.log("Minted successfully in block:", receipt?.blockNumber);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
