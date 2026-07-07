import { describe, it, expect } from 'vitest';
import {
  formatUsdm,
  formatUsdmDisplay,
  parseUsdm,
  formatAddress,
  isAddress,
  explorerUrl,
  addressExplorerUrl,
} from '../src/utils.js';

describe('formatUsdm', () => {
  it('formats 1 USDm (1e18 wei) as "1"', () => {
    expect(formatUsdm(1_000_000_000_000_000_000n)).toBe('1');
  });

  it('formats 0 wei as "0"', () => {
    expect(formatUsdm(0n)).toBe('0');
  });

  it('formats sub-unit amounts correctly', () => {
    expect(formatUsdm(500_000_000_000_000_000n)).toBe('0.5');
  });
});

describe('parseUsdm', () => {
  it('parses "1" to 1e18 wei', () => {
    expect(parseUsdm('1')).toBe(1_000_000_000_000_000_000n);
  });

  it('parses 0.5 to 5e17 wei', () => {
    expect(parseUsdm(0.5)).toBe(500_000_000_000_000_000n);
  });

  it('round-trips through formatUsdm', () => {
    const formatted = formatUsdm(parseUsdm('1.5'));
    expect(formatted).toBe('1.5');
  });
});

describe('formatUsdmDisplay', () => {
  it('formats to 2 decimal places by default', () => {
    expect(formatUsdmDisplay(1_500_000_000_000_000_000n)).toBe('1.50');
  });

  it('respects custom decimal places', () => {
    expect(formatUsdmDisplay(1_234_567_890_000_000_000n, 4)).toBe('1.2346');
  });

  it('handles zero', () => {
    expect(formatUsdmDisplay(0n)).toBe('0.00');
  });
});

describe('formatAddress', () => {
  it('shortens a full address with default chars', () => {
    const addr = '0x1234567890abcdef1234567890abcdef12345678';
    expect(formatAddress(addr)).toBe('0x1234...5678');
  });

  it('respects custom chars parameter', () => {
    const addr = '0x1234567890abcdef1234567890abcdef12345678';
    expect(formatAddress(addr, 6)).toBe('0x123456...345678');
  });

  it('returns the address unchanged if too short to shorten', () => {
    const short = '0x12';
    expect(formatAddress(short)).toBe(short);
  });
});

describe('isAddress', () => {
  it('returns true for a valid 0x address', () => {
    expect(isAddress('0x1234567890abcdef1234567890abcdef12345678')).toBe(true);
  });

  it('returns false for an invalid address', () => {
    expect(isAddress('not-an-address')).toBe(false);
  });

  it('returns false for an address with wrong length', () => {
    expect(isAddress('0x1234')).toBe(false);
  });
});

describe('explorerUrl', () => {
  it('builds a celoscan tx URL', () => {
    expect(explorerUrl('0xabc123')).toBe('https://celoscan.io/tx/0xabc123');
  });
});

describe('addressExplorerUrl', () => {
  it('builds a celoscan address URL', () => {
    expect(addressExplorerUrl('0x1234')).toBe('https://celoscan.io/address/0x1234');
  });
});
