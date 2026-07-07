import { formatEther, parseEther, isAddress as viemIsAddress } from 'viem';

export function formatUsdm(amount: bigint): string {
  return formatEther(amount);
}

export function parseUsdm(amount: string | number): bigint {
  return parseEther(String(amount));
}

/**
 * Format a USDm amount (wei) to a fixed-decimal display string.
 * @param amount Amount in wei.
 * @param decimals Number of decimal places to show (default 2).
 * @returns Formatted string, e.g. "1.50".
 */
export function formatUsdmDisplay(amount: bigint, decimals = 2): string {
  const formatted = formatEther(amount);
  return Number(formatted).toFixed(decimals);
}

export function formatAddress(address: string, chars = 4): string {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Validate whether a string is a valid EVM address (0x + 40 hex chars).
 * @param address The string to validate.
 * @returns true if the string is a valid address.
 */
export function isAddress(address: string): boolean {
  return viemIsAddress(address);
}

export function explorerUrl(txHash: string): string {
  return `https://celoscan.io/tx/${txHash}`;
}

export function addressExplorerUrl(address: string): string {
  return `https://celoscan.io/address/${address}`;
}
