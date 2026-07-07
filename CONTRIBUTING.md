# Contributing to gyro-sdk

Thanks for your interest in improving **gyro-sdk**! This guide covers the
essentials for getting a local clone ready and submitting changes.

## Prerequisites

- Node.js **18** or newer
- npm

## Setup

```bash
git clone https://github.com/phessophissy/gyro-sdk.git
cd gyro-sdk
npm install
```

## Common commands

| Command | Description |
|---------|-------------|
| `npm run build` | Compile `src/` to `dist/` |
| `npm run typecheck` | Type-check without emitting output |
| `npm run test` | Run the unit-test suite |
| `npm run dev` | Watch-compile during development |
| `npm run clean` | Remove the `dist/` output |

## Workflow

1. Create a branch for your change:
   ```bash
   git checkout -b feat/my-improvement
   ```
2. Make your changes in `src/`. Keep the public API **backward-compatible**
   unless you're intentionally making a breaking change (bump the major
   version in that case and document it in `CHANGELOG.md`).
3. Add or update tests under `test/`.
4. Make sure everything is green:
   ```bash
   npm run typecheck && npm run test && npm run build
   ```
5. Write a clear, conventional commit message, e.g.
   `feat(client): add getRoomCount helper`.
6. Open a pull request against `main` and describe **what** changed and **why**.

## Commit message style

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

types: feat, fix, docs, refactor, test, chore, ci, perf
```

## Code style

- TypeScript with `strict` mode (see `tsconfig.json`).
- 2-space indentation, LF line endings, no trailing whitespace
  (enforced via `.editorconfig`).
- Prefer named exports. Add JSDoc to any new public function.

## Releasing

Maintainers publish to npm. Releases are tagged and recorded in
`CHANGELOG.md`. The `prepublishOnly` script cleans and rebuilds `dist/`
automatically.

## License

By contributing you agree that your contributions are licensed under the
[MIT License](./LICENSE).
