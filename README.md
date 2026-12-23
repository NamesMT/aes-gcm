# @namesmt/aes-gcm ![TypeScript heart icon](https://img.shields.io/badge/♡-%23007ACC.svg?logo=typescript&logoColor=white)

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Codecov][codecov-src]][codecov-href]
[![Bundlejs][bundlejs-src]][bundlejs-href]
[![jsDocs.io][jsDocs-src]][jsDocs-href]

**@namesmt/aes-gcm** is a dead simple cross-platform AES-GCM encryption util package.

Note: The result of `encrypt` function is the string of base64 encoded IV and ciphertext, concatenated with a separator.

## Features
- [x] TypeScript ready!

## Usage
### Install package:
```sh
# npm
npm install @namesmt/aes-gcm

# yarn
yarn add @namesmt/aes-gcm

# pnpm (recommended)
pnpm install @namesmt/aes-gcm
```

### Import:
```ts
// ESM
import { decrypt, encrypt } from '@namesmt/aes-gcm'

const plaintext = 'Hello, world!'
const secret = process.env.ENCRYPTION_SECRET! // from: openssl rand -base64 32
const encrypted = await encrypt(plaintext, secret)
const decrypted = await decrypt(encrypted, secret)
```

**Use a long random secret, not a password a person chose.** The key is a single unsalted SHA-256 of it, so anyone holding an encrypted value can quickly guess a weak one. Keep the secret: values encrypted with it cannot be read with a new one.

<details>
<summary>Good to know</summary>

- Text comes back without a leading byte order mark (U+FEFF). For the exact text, pass `true` to get the bytes: `new TextDecoder('utf-8', { ignoreBOM: true }).decode(await decrypt(encrypted, secret, true))`.
- Pass `true` for binary content too; as text, bytes that are not valid UTF-8 are replaced.
- A wrong secret and altered data both throw `Decrypt failed`, with the original error as `cause`.
- Content is held in memory as one string, so it suits small values. The limit is around 400 MB on Node.

</details>

## Releasing

Run `pnpm install` before checking a version locally. Use a higher SemVer without a leading `v` or build metadata. For example, `1.0.0-rc.10` follows `1.0.0-rc.2`.

Prereleases are marked on GitHub and published to npm under `next`, leaving `latest` unchanged.

If npm publication fails after the GitHub release, check npm for the exact version and any pending approvals. Once you confirm the upload failed, dispatch **Release** on `main` with the same version and **publish-only**. Select **dry-run** as well to check the retry without uploading. Only the release workflow and repository URL may differ from the tag.

Releases are version-first and dispatched by hand: one workflow run does the whole release,
so a `git push` on its own never publishes anything.

1. Go to **Actions → Release → Run workflow** and give it the version to ship, e.g. `1.2.0`.
2. [`.github/workflows/release.yml`](.github/workflows/release.yml) verifies the version, runs
   `pnpm run check` and `pnpm run build`, then lets [changelogen](https://github.com/unjs/changelogen)
   write the changelog, bump `package.json`, commit and tag `v<version>`. It pushes that commit and
   tag, creates the GitHub release, and publishes to npm with a short-lived
   [OIDC](https://docs.npmjs.com/generating-provenance-statements) token and `--provenance`.

Tick **dry-run** to do everything up to the commit and stop there — nothing is written back.

Locally, `pnpm run release:check <version>` validates a version against `package.json`, and
`pnpm run release:preview` prints the changelog the next release would get.

One-time setup: publish the package once by hand (npm only offers a trusted publisher for a
package that already exists), then on npmjs.com enable **Settings → Publishing access → Trusted
Publishing** for `NamesMT/aes-gcm` with the workflow filename `release.yml`.

## Roadmap

- [ ] Become the legendary 10000x developer

## License [![License][license-src]][license-href]
[MIT](./LICENSE) License © 2024 [NamesMT](https://github.com/NamesMT)

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/@namesmt/aes-gcm?labelColor=18181B&color=F0DB4F
[npm-version-href]: https://npmjs.com/package/@namesmt/aes-gcm
[npm-downloads-src]: https://img.shields.io/npm/dm/@namesmt/aes-gcm?labelColor=18181B&color=F0DB4F
[npm-downloads-href]: https://npmjs.com/package/@namesmt/aes-gcm
[codecov-src]: https://img.shields.io/codecov/c/gh/namesmt/aes-gcm/main?labelColor=18181B&color=F0DB4F
[codecov-href]: https://codecov.io/gh/namesmt/aes-gcm
[license-src]: https://img.shields.io/github/license/NamesMT/aes-gcm.svg?labelColor=18181B&color=F0DB4F
[license-href]: https://github.com/NamesMT/aes-gcm/blob/main/LICENSE
[bundlejs-src]: https://img.shields.io/bundlejs/size/@namesmt/aes-gcm?labelColor=18181B&color=F0DB4F
[bundlejs-href]: https://bundlejs.com/?q=@namesmt/aes-gcm
[jsDocs-src]: https://img.shields.io/badge/Check_out-jsDocs.io---?labelColor=18181B&color=F0DB4F
[jsDocs-href]: https://www.jsdocs.io/package/@namesmt/aes-gcm
