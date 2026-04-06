import { formatEther, parseEther } from 'viem';

export function formatUsdm(amount: bigint): string {
  return formatEther(amount);
}

export function parseUsdm(amount: string | number): bigint {
  return parseEther(String(amount));
}

export function formatAddress(address: string, chars = 4): string {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function explorerUrl(txHash: string): string {
  return `https://celoscan.io/tx/${txHash}`;
}

export function addressExplorerUrl(address: string): string {
  return `https://celoscan.io/address/${address}`;
}
