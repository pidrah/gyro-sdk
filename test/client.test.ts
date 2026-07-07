import { describe, it, expect } from 'vitest';
import { play, createRoom } from '../src/client.js';
import { MIN_SPIN, MAX_SPIN, MIN_ENTRY_FEE, MAX_ENTRY_FEE, parseUsdm } from '../src/index.js';

// A dummy walletClient — the validation runs before any RPC call, so the
// wallet client is never actually used when invalid input is rejected.
const dummyWalletClient = {} as any;

describe('play validation', () => {
  it('rejects spin below MIN_SPIN', async () => {
    await expect(play(dummyWalletClient, 1n, 0)).rejects.toThrow(RangeError);
    await expect(play(dummyWalletClient, 1n, 0)).rejects.toThrow(
      `between ${MIN_SPIN} and ${MAX_SPIN}`,
    );
  });

  it('rejects spin above MAX_SPIN', async () => {
    await expect(play(dummyWalletClient, 1n, 11)).rejects.toThrow(RangeError);
    await expect(play(dummyWalletClient, 1n, 11)).rejects.toThrow(
      `between ${MIN_SPIN} and ${MAX_SPIN}`,
    );
  });

  it('rejects non-integer spin', async () => {
    await expect(play(dummyWalletClient, 1n, 5.5)).rejects.toThrow(RangeError);
  });
});

describe('createRoom validation', () => {
  it('rejects entryFee below MIN_ENTRY_FEE', async () => {
    const tooLow = MIN_ENTRY_FEE - 1n;
    await expect(createRoom(dummyWalletClient, 1n, tooLow)).rejects.toThrow(RangeError);
  });

  it('rejects entryFee above MAX_ENTRY_FEE', async () => {
    const tooHigh = MAX_ENTRY_FEE + 1n;
    await expect(createRoom(dummyWalletClient, 1n, tooHigh)).rejects.toThrow(RangeError);
  });

  it('does not reject entryFee at the minimum boundary', async () => {
    // At the boundary the validation passes; the call then tries to use the
    // dummy walletClient and throws a different error (not RangeError).
    await expect(createRoom(dummyWalletClient, 1n, MIN_ENTRY_FEE)).rejects.not.toThrow(
      RangeError,
    );
  });

  it('accepts a valid mid-range entry fee (validation passes)', async () => {
    const validFee = parseUsdm('0.5');
    await expect(createRoom(dummyWalletClient, 1n, validFee)).rejects.not.toThrow(RangeError);
  });
});
