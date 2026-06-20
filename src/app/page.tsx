"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { BalanceCard } from "@/components/BalanceCard";
import { SendForm } from "@/components/SendForm";

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <header className="mb-10 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Web3 Wallet Dashboard
          </h1>
          <p className="mt-1 text-sm text-white/50">
            Next.js 14 · wagmi · viem · RainbowKit
          </p>
        </div>
        <ConnectButton />
      </header>

      {!isConnected ? (
        <div className="rounded-2xl border border-border bg-panel/60 p-10 text-center backdrop-blur">
          <p className="text-white/70">
            Connect your wallet to view balances and send ETH.
          </p>
          <p className="mt-2 text-sm text-white/40">
            Tip: switch MetaMask to the <strong>Sepolia</strong> testnet and grab
            free test ETH from a faucet.
          </p>
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2">
          <BalanceCard />
          <SendForm />
        </section>
      )}

      <footer className="mt-12 text-center text-xs text-white/30">
        Built by Navid Nahardani · navid-nhd.github.io
      </footer>
    </main>
  );
}
