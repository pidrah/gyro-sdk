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
import { DEFAULT_CONTRACT_ADDRESS, USDM_ADDRESS, CELO_RPC, MIN_SPIN, MAX_SPIN, MAX_PLAYERS, MIN_ENTRY_FEE, MAX_ENTRY_FEE } from './constants.js';
import { formatUsdm } from './utils.js';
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

/**
 * Get all created room IDs on the GyroBoard contract.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns Array of room IDs as bigint.
 */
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

/**
 * Get the full state of a single room.
 * @param roomId The room ID to query.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns Room object with entryFee, currentRound, playerCount, totalPot, highestSpin, and exists.
 */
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

/**
 * Get all rooms with their IDs in a single call.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns Array of RoomWithId objects.
 */
export async function getAllRooms(opts?: GyroSDKConfig): Promise<RoomWithId[]> {
  const ids = await getRoomIds(opts);
  const rooms = await Promise.all(ids.map(async (id) => {
    const room = await getRoom(id, opts);
    return { ...room, roomId: id };
  }));
  return rooms;
}

/**
 * Get all players and their spins for a specific room and round.
 * @param roomId The room ID to query.
 * @param round The round number to query.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns Array of Player objects with player address and spin value.
 */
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

/**
 * Check whether a player has already played in a specific room and round.
 * @param roomId The room ID to query.
 * @param round The round number to query.
 * @param player The player address to check.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns true if the player has already submitted a spin.
 */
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

/**
 * Get a specific player's spin value for a room and round.
 * @param roomId The room ID to query.
 * @param round The round number to query.
 * @param player The player address.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns The player's spin value as bigint.
 */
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

/**
 * Get the contract creator's address.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns The creator's address.
 */
export async function getCreator(opts?: GyroSDKConfig): Promise<Address> {
  const { contractAddress, rpcUrl } = resolveConfig(opts);
  const client = getPublicClient(rpcUrl);
  return client.readContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'creator',
  });
}

/**
 * Get the Mento Dollar (USDm) token address used by the contract.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns The USDm token address.
 */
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

/**
 * Get the USDm (Mento Dollar) balance of an account.
 * @param account The address to check.
 * @param opts Optional config to override the RPC URL.
 * @returns The USDm balance as bigint (wei).
 */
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

/**
 * Get the USDm allowance that an owner has granted to the GyroBoard contract.
 * @param owner The token owner address.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns The allowance amount as bigint (wei).
 */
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
// Convenience readers (derived from the primitives above)
// ---------------------------------------------------------------------------

/**
 * Get the total number of rooms created on the GyroBoard contract.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns The count of rooms as a number.
 */
export async function getRoomCount(opts?: GyroSDKConfig): Promise<number> {
  const ids = await getRoomIds(opts);
  return ids.length;
}

/**
 * Get all rooms that are still accepting players (playerCount < MAX_PLAYERS).
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns Array of RoomWithId objects for active rooms.
 */
export async function getActiveRooms(opts?: GyroSDKConfig): Promise<RoomWithId[]> {
  const rooms = await getAllRooms(opts);
  return rooms.filter((r) => r.playerCount < BigInt(MAX_PLAYERS));
}

/**
 * Get players in a round sorted by spin value, highest first (the leaderboard).
 * @param roomId The room ID to query.
 * @param round The round number to query.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns Array of Player objects sorted by spin descending.
 */
export async function getLeaderboard(
  roomId: bigint | number,
  round: bigint | number,
  opts?: GyroSDKConfig,
): Promise<Player[]> {
  const players = await getRoundPlayers(roomId, round, opts);
  return [...players].sort((a, b) => (b.spin > a.spin ? 1 : b.spin < a.spin ? -1 : 0));
}

/**
 * Check whether a player can still join a round: the room must exist, the round
 * must not be full, and the player must not have already played.
 * @param roomId The room ID to query.
 * @param round The round number to query.
 * @param player The player address to check.
 * @param opts Optional config to override the contract address or RPC URL.
 * @returns true if the player can still submit a spin.
 */
export async function canPlay(
  roomId: bigint | number,
  round: bigint | number,
  player: Address,
  opts?: GyroSDKConfig,
): Promise<boolean> {
  const room = await getRoom(roomId, opts);
  if (!room.exists) return false;
  if (room.playerCount >= BigInt(MAX_PLAYERS)) return false;
  return !(await hasPlayed(roomId, round, player, opts));
}

// ---------------------------------------------------------------------------
// Write operations (require walletClient)
// ---------------------------------------------------------------------------

/**
 * Submit a spin in a room. Requires a funded wallet with sufficient USDm
 * allowance for the GyroBoard contract.
 * @param walletClient A viem WalletClient configured for Celo.
 * @param roomId The room to play in.
 * @param spin The spin value (must be between MIN_SPIN and MAX_SPIN, inclusive).
 * @param opts Optional config to override the contract address.
 * @returns The transaction hash.
 */
export async function play(
  walletClient: WalletClient<Transport, Chain, Account>,
  roomId: bigint | number,
  spin: number,
  opts?: GyroSDKConfig,
): Promise<`0x${string}`> {
  if (spin < MIN_SPIN || spin > MAX_SPIN || !Number.isInteger(spin)) {
    throw new RangeError(`spin must be an integer between ${MIN_SPIN} and ${MAX_SPIN} (inclusive), got ${spin}`);
  }
  const { contractAddress } = resolveConfig(opts);
  return walletClient.writeContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'play',
    args: [BigInt(roomId), BigInt(spin)],
  });
}

/**
 * Create a new room with a specified entry fee.
 * @param walletClient A viem WalletClient configured for Celo.
 * @param roomId The desired room ID.
 * @param entryFee The entry fee in wei (use parseUsdm to convert from USDm).
 * @param opts Optional config to override the contract address.
 * @returns The transaction hash.
 */
export async function createRoom(
  walletClient: WalletClient<Transport, Chain, Account>,
  roomId: bigint | number,
  entryFee: bigint,
  opts?: GyroSDKConfig,
): Promise<`0x${string}`> {
  if (entryFee < MIN_ENTRY_FEE || entryFee > MAX_ENTRY_FEE) {
    throw new RangeError(
      `entryFee must be between ${formatUsdm(MIN_ENTRY_FEE)} and ${formatUsdm(MAX_ENTRY_FEE)} USDm, got ${formatUsdm(entryFee)}`
    );
  }
  const { contractAddress } = resolveConfig(opts);
  return walletClient.writeContract({
    address: contractAddress,
    abi: GYROBOARD_ABI,
    functionName: 'createRoom',
    args: [BigInt(roomId), entryFee],
  });
}

/**
 * Approve the GyroBoard contract to spend USDm on behalf of the wallet owner.
 * @param walletClient A viem WalletClient configured for Celo.
 * @param amount The amount to approve in wei (defaults to max uint256).
 * @param opts Optional config to override the contract address.
 * @returns The transaction hash.
 */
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

/**
 * Transfer USDm tokens to a recipient address.
 * @param walletClient A viem WalletClient configured for Celo.
 * @param to The recipient address.
 * @param amount The amount to transfer in wei.
 * @returns The transaction hash.
 */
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
