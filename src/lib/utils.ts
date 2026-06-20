export function shortAddress(addr?: string) {
  if (!addr) return "";
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function explorerTxUrl(chainId: number | undefined, hash: string) {
  const base =
    chainId === 1
      ? "https://etherscan.io"
      : chainId === 8453
      ? "https://basescan.org"
      : "https://sepolia.etherscan.io";
  return `${base}/tx/${hash}`;
}
