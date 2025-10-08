import {
  createKeyPairSignerFromBytes,
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  devnet,
  airdropFactory,
  lamports,
} from "@solana/kit";
import wallet from "./dev-wallet.json";

const LAMPORTS_PER_SOL = BigInt(1_000_000_000);

const keypair = await createKeyPairSignerFromBytes(new Uint8Array(wallet));
console.log(`Your Solana wallet address: ${keypair.address}`);

const rpc = createSolanaRpc(
  devnet(
    "https://solemn-wiser-isle.solana-devnet.quiknode.pro/c75e007fb33c31661f05e3fc4bbf2d5f41f6961a/",
  ),
);
const rpcSubscriptions = createSolanaRpcSubscriptions(
  devnet(
    "wss://solemn-wiser-isle.solana-devnet.quiknode.pro/c75e007fb33c31661f05e3fc4bbf2d5f41f6961a/",
  ),
);

const airdrop = airdropFactory({ rpc, rpcSubscriptions });

try {
  const sig = await airdrop({
    commitment: "confirmed",
    recipientAddress: keypair.address,
    lamports: lamports(2n * LAMPORTS_PER_SOL),
  });
  console.log(`Success! Check out your TX here:
https://explorer.solana.com/tx/${sig}?cluster=devnet`);
} catch (error) {
  console.error(`Oops, something went wrong: ${error}`);
}
