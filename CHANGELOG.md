# Changelog


## v1.1.4

[compare changes](https://github.com/NamesMT/aes-gcm/compare/v1.1.3...v1.1.4)

### 🔥 Performance

- Speed up base64 of large values ([9dfed62](https://github.com/NamesMT/aes-gcm/commit/9dfed62))

### 🩹 Fixes

- **deps:** Update pnpm to 12.30.1 ([f64a1f2](https://github.com/NamesMT/aes-gcm/commit/f64a1f2))
- Wait a day before installing new dependency versions ([ecb281f](https://github.com/NamesMT/aes-gcm/commit/ecb281f))

### 🤖 CI

- Run release tools from the lockfile and pin actions ([ed5dbab](https://github.com/NamesMT/aes-gcm/commit/ed5dbab))
- Pin the actions of the other workflows ([379dbb3](https://github.com/NamesMT/aes-gcm/commit/379dbb3))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v1.1.3

[compare changes](https://github.com/NamesMT/aes-gcm/compare/v1.1.2...v1.1.3)

### 🩹 Fixes

- Keep published types correct without @types/node or with version 25 and later ([9356ed9](https://github.com/NamesMT/aes-gcm/commit/9356ed9))
- Let encrypt() run in the Vitest jsdom environment ([dc3c08e](https://github.com/NamesMT/aes-gcm/commit/dc3c08e))
- Stop decrypt() running out of memory on large input ([7f431e9](https://github.com/NamesMT/aes-gcm/commit/7f431e9))
- Attach the cause of a failed decrypt instead of logging it ([65e4d5a](https://github.com/NamesMT/aes-gcm/commit/65e4d5a))
- Encrypt the bytes a buffer held when encrypt() was called ([4320f62](https://github.com/NamesMT/aes-gcm/commit/4320f62))

### 💅 Refactors

- Remove a redundant separator check ([f03b186](https://github.com/NamesMT/aes-gcm/commit/f03b186))

### 📖 Documentation

- Ask for a random secret and describe decrypted text ([2b2e665](https://github.com/NamesMT/aes-gcm/commit/2b2e665))
- Correct the release steps and remove dead pointers ([4ed02d0](https://github.com/NamesMT/aes-gcm/commit/4ed02d0))

### ✅ Tests

- Pin ciphertexts written by published versions ([372d35a](https://github.com/NamesMT/aes-gcm/commit/372d35a))

### 🤖 CI

- Check npm provenance metadata and support guarded publish-only retries ([f3af268](https://github.com/NamesMT/aes-gcm/commit/f3af268))
- Update Node actions and limit checkout credentials to read-only fetches ([464bdeb](https://github.com/NamesMT/aes-gcm/commit/464bdeb))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))
- Trung Dang ([@NamesMT](https://github.com/NamesMT))

## v1.1.2

[compare changes](https://github.com/NamesMT/aes-gcm/compare/v1.1.1...v1.1.2)

### 🩹 Fixes

- **release:** Validate canonical versions and order prereleases with semver ([3b394b1](https://github.com/NamesMT/aes-gcm/commit/3b394b1))
- **release:** Validate notes before pushing the commit and tag atomically ([3b883cd](https://github.com/NamesMT/aes-gcm/commit/3b883cd))
- Build distribution files for clean npm and pnpm packs ([2ef7c6b](https://github.com/NamesMT/aes-gcm/commit/2ef7c6b))
- Mark GitHub prereleases and publish them to npm next ([9a13fb4](https://github.com/NamesMT/aes-gcm/commit/9a13fb4))

### 📖 Documentation

- Add the working-method, conciseness and user-docs rules ([26f24a8](https://github.com/NamesMT/aes-gcm/commit/26f24a8))
- Make the README rule a preference, not a false description ([73d5a71](https://github.com/NamesMT/aes-gcm/commit/73d5a71))
- Add the three-tier docs convention ([8807e8e](https://github.com/NamesMT/aes-gcm/commit/8807e8e))
- **agent:** Canonical section names and order, and the method inline ([91b5f29](https://github.com/NamesMT/aes-gcm/commit/91b5f29))
- **agents:** Bound code-comment length, not just its topic ([9e6baee](https://github.com/NamesMT/aes-gcm/commit/9e6baee))
- Re-baseline agent docs onto canonical blocks ([982e461](https://github.com/NamesMT/aes-gcm/commit/982e461))

### 🏡 Chore

- **devcontainer:** Migrate pnpm store mount to XDG ~/.local/share/pnpm ([040a8bb](https://github.com/NamesMT/aes-gcm/commit/040a8bb))
- Upgrade TypeScript, Vitest and Vite and load source exports in the playground ([2fc4e8a](https://github.com/NamesMT/aes-gcm/commit/2fc4e8a))

### ✅ Tests

- **release:** Distinguish invalid versions from non-increasing updates ([80cec43](https://github.com/NamesMT/aes-gcm/commit/80cec43))

### ❤️ Contributors

- Trung Dang ([@NamesMT](https://github.com/NamesMT))
- Codex
- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v1.1.1

[compare changes](https://github.com/NamesMT/aes-gcm/compare/v1.1.0...v1.1.1)

### 🩹 Fixes

- Exclude playground from tsconfig typecheck ([ab2b73a](https://github.com/NamesMT/aes-gcm/commit/ab2b73a))
- Publish npm metadata and correct repository URL casing ([2053921](https://github.com/NamesMT/aes-gcm/commit/2053921))
- Publish npm metadata and correct repository URL casing ([3ee28e9](https://github.com/NamesMT/aes-gcm/commit/3ee28e9))

### 🏡 Chore

- **devcontainer:** Migrate from Alpine (musl) to Arch (glibc) image ([3618646](https://github.com/NamesMT/aes-gcm/commit/3618646))
- **devcontainer:** Bootstrap pnpm via corepack when missing ([b0d582d](https://github.com/NamesMT/aes-gcm/commit/b0d582d))

### 🤖 CI

- **release:** Dispatch releases by hand and add an AGENTS.md ([cfe7694](https://github.com/NamesMT/aes-gcm/commit/cfe7694))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v1.1.0

[compare changes](https://github.com/namesmt/aes-gcm/compare/v1.0.1...v1.1.0)

### 📦 Build

- ⚠️  Migrate to tsdown with native import maps ([b33dfbc](https://github.com/namesmt/aes-gcm/commit/b33dfbc))

### 🤖 CI

- Add CI workflow ([600058e](https://github.com/namesmt/aes-gcm/commit/600058e))

#### ⚠️ Breaking Changes

- ⚠️  Migrate to tsdown with native import maps ([b33dfbc](https://github.com/namesmt/aes-gcm/commit/b33dfbc))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v1.0.1

[compare changes](https://github.com/namesmt/aes-gcm/compare/v1.0.0...v1.0.1)

### 🩹 Fixes

- Use relative paths (drop deprecated `baseUrl`) ([9426a31](https://github.com/namesmt/aes-gcm/commit/9426a31))

### 💅 Refactors

- Fix lint, improve JSDoc accuracy, await async assertions ([e413d27](https://github.com/namesmt/aes-gcm/commit/e413d27))

### 🏡 Chore

- Migrate to pnpm 12 ([c04626a](https://github.com/namesmt/aes-gcm/commit/c04626a))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v1.0.0

[compare changes](https://github.com/namesmt/aes-gcm/compare/v0.1.3...v1.0.0)

### 🚀 Enhancements

- Support buffer input/output ([30dc007](https://github.com/namesmt/aes-gcm/commit/30dc007))

### 🏡 Chore

- Update deps ([1612150](https://github.com/namesmt/aes-gcm/commit/1612150))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.1.3

[compare changes](https://github.com/namesmt/aes-gcm/compare/v0.1.2...v0.1.3)

### 🏡 Chore

- Housekeeping ([33c28c5](https://github.com/namesmt/aes-gcm/commit/33c28c5))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.1.2

[compare changes](https://github.com/namesmt/aes-gcm/compare/v0.1.1...v0.1.2)

### 📦 Build

- Fix build error because of alias ([ac566d5](https://github.com/namesmt/aes-gcm/commit/ac566d5))

### 🏡 Chore

- Add keywords ([a40765c](https://github.com/namesmt/aes-gcm/commit/a40765c))
- Update deps ([91ab8a7](https://github.com/namesmt/aes-gcm/commit/91ab8a7))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.1.1


### 🏡 Chore

- Init ([6b1666b](https://github.com/namesmt/aes-gcm/commit/6b1666b))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

