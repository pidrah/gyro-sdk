import { createPublicClient, http, maxUint256, } from 'viem';
import { celo } from 'viem/chains';
import { GYROBOARD_ABI, ERC20_ABI } from './abi.js';
import { DEFAULT_CONTRACT_ADDRESS, USDM_ADDRESS, CELO_RPC } from './constants.js';
function resolveConfig(opts) {
    return {
        contractAddress: opts?.contractAddress ?? DEFAULT_CONTRACT_ADDRESS,
        rpcUrl: opts?.rpcUrl ?? CELO_RPC,
    };
}
function getPublicClient(rpcUrl) {
    return createPublicClient({ chain: celo, transport: http(rpcUrl) });
}
// ---------------------------------------------------------------------------
// Read-only: GyroBoard
// ---------------------------------------------------------------------------
export async function getRoomIds(opts) {
    const { contractAddress, rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    const ids = await client.readContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'getRoomIds',
    });
    return [...ids];
}
export async function getRoom(roomId, opts) {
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
export async function getAllRooms(opts) {
    const ids = await getRoomIds(opts);
    const rooms = await Promise.all(ids.map(async (id) => {
        const room = await getRoom(id, opts);
        return { ...room, roomId: id };
    }));
    return rooms;
}
export async function getRoundPlayers(roomId, round, opts) {
    const { contractAddress, rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    const players = await client.readContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'getRoundPlayers',
        args: [BigInt(roomId), BigInt(round)],
    });
    return players.map((p) => ({ player: p.player, spin: p.spin }));
}
export async function hasPlayed(roomId, round, player, opts) {
    const { contractAddress, rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    return client.readContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'hasPlayed',
        args: [BigInt(roomId), BigInt(round), player],
    });
}
export async function getPlayerSpin(roomId, round, player, opts) {
    const { contractAddress, rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    return client.readContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'playerSpins',
        args: [BigInt(roomId), BigInt(round), player],
    });
}
export async function getCreator(opts) {
    const { contractAddress, rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    return client.readContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'creator',
    });
}
export async function getMentoDollar(opts) {
    const { contractAddress, rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    return client.readContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'mentoDollar',
    });
}
// ---------------------------------------------------------------------------
// Read-only: USDm (ERC20)
// ---------------------------------------------------------------------------
export async function getUsdmBalance(account, opts) {
    const { rpcUrl } = resolveConfig(opts);
    const client = getPublicClient(rpcUrl);
    return client.readContract({
        address: USDM_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'balanceOf',
        args: [account],
    });
}
export async function getUsdmAllowance(owner, opts) {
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
export async function play(walletClient, roomId, spin, opts) {
    const { contractAddress } = resolveConfig(opts);
    return walletClient.writeContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'play',
        args: [BigInt(roomId), BigInt(spin)],
    });
}
export async function createRoom(walletClient, roomId, entryFee, opts) {
    const { contractAddress } = resolveConfig(opts);
    return walletClient.writeContract({
        address: contractAddress,
        abi: GYROBOARD_ABI,
        functionName: 'createRoom',
        args: [BigInt(roomId), entryFee],
    });
}
export async function approveUsdm(walletClient, amount = maxUint256, opts) {
    const { contractAddress } = resolveConfig(opts);
    return walletClient.writeContract({
        address: USDM_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [contractAddress, amount],
    });
}
export async function transferUsdm(walletClient, to, amount) {
    return walletClient.writeContract({
        address: USDM_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'transfer',
        args: [to, amount],
    });
}
//# sourceMappingURL=client.js.map