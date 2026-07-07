import {
  createPublicClient,
  http,
  type Address,
  type PublicClient,
  type Transport,
  type Account,
  type Chain,
  maxUint256,
} from 'viem';
import { celo } from 'viem/chains';
import { GYROBOARD_ABI, ERC20_ABI } from './abi.js';
import { DEFAULT_CONTRACT_ADDRESS, USDM_ADDRESS, CELO_RPC } from './constants.js';
import type { GyroSDKConfig, Room, Player, RoomWithId, WalletClient } from './types.js';

function resolveConfig(opts?: GyroSDKConfig) {
  return {
    contractAddress: opts?.contractAddress ?? DEFAULT_CONTRACT_ADDRESS,
    rpcUrl: opts?.rpcUrl ?? CELO_RPC,
  };
}

function getPublicClient(rpcUrl: string): PublicClient<Transport, Chain> {
  return createPublicClient({ chain: celo, transport: http(rpcUrl) }) as PublicClient<Transport, Chain>;
}

// ---------------------------------------------------------------------------
// Read-only: GyroBoard
// ---------------------------------------------------------------------------

export async function getRoomIds(opts?: GyroSDKConfig): Promise<bigint[]> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  const ids = await client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'getRoomIds',
  });
  return [...ids];
}

export async function getRoom(roomId: bigint | number, opts?: GyroSDKConfig): Promise<Room> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  const result = await client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'rooms',
    args: [BigInt(roomId)],
  });
  return {
    entryFee: result[0],
    currentRound: result[1],
    playerCount: result[2],
    totalPot: result[3],
    highestSpin: result[4],
    exists: result[5],
  };
}

export async function getAllRooms(opts?: GyroSDKConfig): Promise<RoomWithId[]> {
  const ids = await getRoomIds(opts);
  const rooms = await Promise.all(ids.map(async (id) => {
    const room = await getRoom(id, opts);
    return { ...room, roomId: id };
  }));
  return rooms;
}

export async function getRoundPlayers(
  roomId: bigint | number,
  round: bigint | number,
  opts?: GyroSDKConfig,
): Promise<Player[]> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  const players = await client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'getRoundPlayers',
    args: [BigInt(roomId), BigInt(round)],
  });
  return players.map((p: any) => ({ player: p.player, spin: p.spin }));
}

export async function hasPlayed(
  roomId: bigint | number,
  round: bigint | number,
  player: Address,
  opts?: GyroSDKConfig,
): Promise<boolean> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'hasPlayed',
    args: [BigInt(roomId), BigInt(round), player],
  });
}

export async function getPlayerSpin(
  roomId: bigint | number,
  round: bigint | number,
  player: Address,
  opts?: GyroSDKConfig,
): Promise<bigint> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'playerSpins',
    args: [BigInt(roomId), BigInt(round), player],
  });
}

export async function getCreator(opts?: GyroSDKConfig): Promise<Address> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'creator',
  });
}

export async function getMentoDollar(opts?: GyroSDKConfig): Promise<Address> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'mentoDollar',
  }) as Promise<Address>;
}

// ---------------------------------------------------------------------------
// Read-only: USDm (ERC20)
// ---------------------------------------------------------------------------

export async function getUsdmBalance(account: Address, opts?: GyroSDKConfig): Promise<bigint> {
  const { rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: USDM_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [account],
  });
}

export async function getUsdmAllowance(owner: Address, opts?: GyroSDKConfig): Promise<bigint> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: USDM_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: [owner, contractAddress],
  });
}

// ---------------------------------------------------------------------------
// Write operations (require walletClient)
// ---------------------------------------------------------------------------

export async function play(
  walletClient: WalletClient<Transport, Chain, Account>,
  roomId: bigint | number,
  spin: number,
  opts?: GyroSDKConfig,
): Promise<`0x${string}`> {
  const { contractAddress } = resolveConfig(opts);
  return walletClient.writeContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'play',
    args: [BigInt(roomId), BigInt(spin)],
  });
}

export async function createRoom(
  walletClient: WalletClient<Transport, Chain, Account>,
  roomId: bigint | number,
  entryFee: bigint,
  opts?: GyroSDKConfig,
): Promise<`0x${string}`> {
  const { contractAddress } = resolveConfig(opts);
  return walletClient.writeContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'createRoom',
    args: [BigInt(roomId), entryFee],
  });
}

export async function approveUsdm(
  walletClient: WalletClient<Transport, Chain, Account>,
  amount: bigint = maxUint256,
  opts?: GyroSDKConfig,
): Promise<`0x${string}`> {
  const { contractAddress } = resolveConfig(opts);
  return walletClient.writeContract({
    address: USDM_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'approve',
    args: [contractAddress, amount],
  });
}

export async function transferUsdm(
  walletClient: WalletClient<Transport, Chain, Account>,
  to: Address,
  amount: bigint,
): Promise<`0x${string}`> {
  return walletClient.writeContract({
    address: USDM_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'transfer',
    args: [to, amount],
  });
}
