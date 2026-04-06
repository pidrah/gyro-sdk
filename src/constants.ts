import { type Address } from 'viem';

export const CELO_CHAIN_ID = 42220;
export const CELO_RPC = 'https://forno.celo.org';

export const USDM_ADDRESS: Address = '0x765DE816845861e75A25fCA122bb6898B8B1282a';

export const DEFAULT_CONTRACT_ADDRESS: Address = '0xa0C01234FEEA3401dE13598b3ef823afe0a9672B';

export const MIN_SPIN = 1;
export const MAX_SPIN = 10;
export const MAX_PLAYERS = 10;
export const WINNER_SHARE = 90;
export const CREATOR_SHARE = 10;
export const MIN_ENTRY_FEE = 20_000_000_000_000_000n; // 0.02 USDm (18 decimals)
export const MAX_ENTRY_FEE = 100_000_000_000_000_000_000n; // 100 USDm
