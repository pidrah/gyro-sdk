import { formatEther, parseEther } from 'viem';
export function formatUsdm(amount) {
    return formatEther(amount);
}
export function parseUsdm(amount) {
    return parseEther(String(amount));
}
export function formatAddress(address, chars = 4) {
    if (address.length <= chars * 2 + 3)
        return address;
    return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}
export function explorerUrl(txHash) {
    return `https://celoscan.io/tx/${txHash}`;
}
export function addressExplorerUrl(address) {
    return `https://celoscan.io/address/${address}`;
}
//# sourceMappingURL=utils.js.map