import type { Address } from 'viem';
export interface GyroSDKConfig {
    contractAddress?: Address;
    rpcUrl?: string;
}
export interface Room {
    entryFee: bigint;
    currentRound: bigint;
    playerCount: bigint;
    totalPot: bigint;
    highestSpin: bigint;
    exists: boolean;
}
export interface Player {
    player: Address;
    spin: bigint;
}
export interface RoomWithId extends Room {
    roomId: bigint;
}
export interface TxResult {
    hash: `0x${string}`;
}
//# sourceMappingURL=types.d.ts.map