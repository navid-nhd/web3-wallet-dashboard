"use client";

import { useState } from "react";
import {
  useAccount,
  useSendTransaction,
  useWaitForTransactionReceipt,
} from "wagmi";
import { parseEther, isAddress } from "viem";
import { explorerTxUrl } from "@/lib/utils";

export function SendForm() {
  const { chain } = useAccount();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  const { sendTransaction, data: hash, isPending, error, reset } =
    useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const valid = isAddress(to) && Number(amount) > 0;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    sendTransaction({ to: to as `0x${string}`, value: parseEther(amount) });
  }

  function friendlyError(): string | null {
    if (!error) return null;
    const msg = error.message.toLowerCase();
    if (msg.includes("rejected")) return "You cancelled the transaction.";
    if (msg.includes("insufficient")) return "Insufficient funds for this transfer.";
    return "Something went wrong. Please try again.";
  }

  return (
    <div className="rounded-2xl border border-border bg-panel/60 p-6 backdrop-blur">
      <h2 className="text-sm font-medium uppercase tracking-wider text-white/40">
        Send ETH
      </h2>

      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input
          className="w-full rounded-lg border border-border bg-black/30 px-3 py-2 text-sm outline-none focus:border-accent"
          placeholder="Recipient address (0x...)"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
        <input
          className="w-full rounded-lg border border-border bg-black/30 px-3 py-2 text-sm outline-none focus:border-accent"
          placeholder="Amount (ETH)"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          type="submit"
          disabled={!valid || isPending || isConfirming}
          className="w-full rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending
            ? "Confirm in wallet…"
            : isConfirming
            ? "Submitting…"
            : "Send"}
        </button>
      </form>

      <div className="mt-3 min-h-[1.25rem] text-sm">
        {isSuccess && hash && (
          <a
            href={explorerTxUrl(chain?.id, hash)}
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:underline"
            onClick={() => {
              setTo("");
              setAmount("");
            }}
          >
            ✅ Sent — view on explorer ↗
          </a>
        )}
        {friendlyError() && (
          <button
            onClick={() => reset()}
            className="text-rose-400 hover:underline"
          >
            {friendlyError()} (dismiss)
          </button>
        )}
      </div>
    </div>
  );
}
