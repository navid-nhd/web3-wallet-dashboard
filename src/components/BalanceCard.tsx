"use client";

import { useAccount, useBalance } from "wagmi";
import { shortAddress } from "@/lib/utils";

export function BalanceCard() {
  const { address, chain } = useAccount();
  const { data, isLoading } = useBalance({ address });

  return (
    <div className="rounded-2xl border border-border bg-panel/60 p-6 backdrop-blur">
      <h2 className="text-sm font-medium uppercase tracking-wider text-white/40">
        Balance
      </h2>

      {isLoading ? (
        <div className="skeleton mt-4 h-9 w-40" />
      ) : (
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-bold">
            {Number(data?.formatted ?? 0).toFixed(4)}
          </span>
          <span className="text-white/50">{data?.symbol ?? "ETH"}</span>
        </div>
      )}

      <dl className="mt-6 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-white/40">Address</dt>
          <dd className="font-mono text-white/80">{shortAddress(address)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-white/40">Network</dt>
          <dd className="text-white/80">{chain?.name ?? "—"}</dd>
        </div>
      </dl>
    </div>
  );
}
