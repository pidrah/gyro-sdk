import { type Address } from 'viem';
import type { GyroSDKConfig, Room, Player, RoomWithId } from './types.js';
export declare function getRoomIds(opts?: GyroSDKConfig): Promise<bigint[]>;
export declare function getRoom(roomId: bigint | number, opts?: GyroSDKConfig): Promise<Room>;
export declare function getAllRooms(opts?: GyroSDKConfig): Promise<RoomWithId[]>;
export declare function getRoundPlayers(roomId: bigint | number, round: bigint | number, opts?: GyroSDKConfig): Promise<Player[]>;
export declare function hasPlayed(roomId: bigint | number, round: bigint | number, player: Address, opts?: GyroSDKConfig): Promise<boolean>;
export declare function getPlayerSpin(roomId: bigint | number, round: bigint | number, player: Address, opts?: GyroSDKConfig): Promise<bigint>;
export declare function getCreator(opts?: GyroSDKConfig): Promise<Address>;
export declare function getMentoDollar(opts?: GyroSDKConfig): Promise<Address>;
export declare function getUsdmBalance(account: Address, opts?: GyroSDKConfig): Promise<bigint>;
export declare function getUsdmAllowance(owner: Address, opts?: GyroSDKConfig): Promise<bigint>;
export declare function play(walletClient: any, roomId: bigint | number, spin: number, opts?: GyroSDKConfig): Promise<`0x${string}`>;
export declare function createRoom(walletClient: any, roomId: bigint | number, entryFee: bigint, opts?: GyroSDKConfig): Promise<`0x${string}`>;
export declare function approveUsdm(walletClient: any, amount?: bigint, opts?: GyroSDKConfig): Promise<`0x${string}`>;
export declare function transferUsdm(walletClient: any, to: Address, amount: bigint): Promise<`0x${string}`>;
//# sourceMappingURL=client.d.ts.map