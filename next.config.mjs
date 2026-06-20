// When deploying to GitHub Pages as a PROJECT page (navid-nhd.github.io/web3-wallet-dashboard)
// we need a basePath. Set GH_PAGES=true in the deploy workflow; local dev stays at "/".
const repo = 'web3-wallet-dashboard';
const isGhPages = process.env.GH_PAGES === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export -> works on GitHub Pages (no Node server needed).
  output: 'export',
  images: { unoptimized: true },
  ...(isGhPages ? { basePath: `/${repo}`, assetPrefix: `/${repo}/` } : {}),
  // wagmi/walletconnect pull in optional native deps in some setups; this keeps the
  // client bundle clean by treating them as externals when not installed.
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
};

export default nextConfig;
