# Web3 Wallet Dashboard

A clean, production-style **Web3 wallet dashboard** built with **Next.js 14 (App Router)**, **wagmi**, **viem** and **RainbowKit**. Connect a wallet, view your balance, and send ETH — with proper loading, error and transaction-confirmation states.

> Live demo: _add your deployed link here_ · Author: [navid-nhd.github.io](https://navid-nhd.github.io)

## Features

- 🔗 **Wallet connection** via RainbowKit (MetaMask, WalletConnect, Coinbase, …)
- 💰 **Live balance** with skeleton loading
- ➡️ **Send ETH** with address validation, unit conversion and a full transaction lifecycle (confirm → submit → confirmed)
- 🧾 **Explorer link** for every successful transaction
- 🙂 **Friendly error handling** (e.g. user-rejected vs. insufficient funds)
- 🌑 Dark, responsive UI

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript |
| Web3 hooks | wagmi v2 |
| Low-level | viem v2 |
| Wallet UI | RainbowKit v2 |
| Data/cache | TanStack Query |
| Styling | Tailwind CSS |

## Getting started

```bash
# 1. install
npm install

# 2. add your WalletConnect Project ID (free at https://cloud.reown.com)
cp .env.local.example .env.local
#   then edit .env.local and set NEXT_PUBLIC_WC_PROJECT_ID

# 3. run
npm run dev
```

Open http://localhost:3000, switch MetaMask to the **Sepolia** testnet, grab free
test ETH from a Sepolia faucet, and try sending a small amount.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx       # root layout + Providers
│  ├─ providers.tsx    # Wagmi + Query + RainbowKit providers
│  ├─ page.tsx         # dashboard page (connect gate)
│  └─ globals.css      # theme + skeleton shimmer
├─ components/
│  ├─ BalanceCard.tsx  # balance + account info
│  └─ SendForm.tsx     # send-ETH form with tx lifecycle
└─ lib/
   ├─ wagmi.ts         # chains + config
   └─ utils.ts         # address shortening + explorer URLs
```

## License

MIT — free to use as a portfolio reference.
