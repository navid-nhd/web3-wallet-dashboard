import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, sepolia, base } from "wagmi/chains";

// Grab a free Project ID at https://cloud.reown.com (formerly WalletConnect Cloud)
// and put it in .env.local as NEXT_PUBLIC_WC_PROJECT_ID.
export const config = getDefaultConfig({
  appName: "Web3 Wallet Dashboard",
  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID ?? "YOUR_PROJECT_ID",
  chains: [sepolia, mainnet, base],
  ssr: true,
});
