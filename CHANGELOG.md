# Changelog

All notable changes to **gyro-sdk** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `WalletClient` type re-exported from `viem` for typed write operations.
- Input validation for `play` (spin range 1–10) and `createRoom` (entry-fee bounds).
- Convenience readers: `getRoomCount`, `getActiveRooms`, `getLeaderboard`, `canPlay`.
- Utility helpers: `isAddress`, `roundNumber`, `roundIsFull`.
- JSDoc on all public functions.
- Unit-test suite (vitest) for utilities and client validation.
- `typecheck`, `clean`, and `test` npm scripts.

### Changed
- Write functions now accept a typed `WalletClient` instead of `any`.
- `prepublishOnly` now cleans `dist` before building.
- CI runs `typecheck` and `test` in addition to `build`.

### Removed
- `node_modules` and generated `dist` output are no longer tracked in git.

## [1.0.0] - 2025-01-01

### Added
- Initial GyroBoard SDK for Celo with USDm.
- Read helpers: `getRoomIds`, `getRoom`, `getAllRooms`, `getRoundPlayers`,
  `hasPlayed`, `getPlayerSpin`, `getCreator`, `getMentoDollar`,
  `getUsdmBalance`, `getUsdmAllowance`.
- Write helpers: `play`, `createRoom`, `approveUsdm`, `transferUsdm`.
- Utilities: `formatUsdm`, `parseUsdm`, `formatAddress`, `explorerUrl`,
  `addressExplorerUrl`.
- CI/CD and growth-pulse GitHub workflows.

[Unreleased]: https://github.com/phessophissy/gyro-sdk/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/phessophissy/gyro-sdk/releases/tag/v1.0.0
