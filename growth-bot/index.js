import {
  DEFAULT_CONTRACT_ADDRESS,
  CELO_CHAIN_ID,
  GYROBOARD_ABI,
  getRoomIds,
  formatUsdm,
  parseUsdm,
} from 'gyro-sdk';

console.log('GyroBoard Growth Bot running...');
console.log('Contract Address:', DEFAULT_CONTRACT_ADDRESS);
console.log('Chain ID:', CELO_CHAIN_ID);

if (!GYROBOARD_ABI || !Array.isArray(GYROBOARD_ABI)) {
  console.error('Smoke check failed: GYROBOARD_ABI is not available.');
  process.exit(1);
}

if (typeof getRoomIds !== 'function') {
  console.error('Smoke check failed: getRoomIds is not a function.');
  process.exit(1);
}

if (typeof formatUsdm !== 'function' || typeof parseUsdm !== 'function') {
  console.error('Smoke check failed: utility functions not available.');
  process.exit(1);
}

console.log('ABI entries:', GYROBOARD_ABI.length);
console.log('formatUsdm(1000000):', formatUsdm(1000000n));
console.log('parseUsdm("1.5"):', parseUsdm('1.5').toString());
console.log('Smoke check passed: gyro-sdk loaded successfully.');
