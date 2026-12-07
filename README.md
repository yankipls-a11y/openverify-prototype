# OpenVerify Age Verification Prototype

Interactive web prototype of the **OpenVerify** age-verification protocol from `prototype-ver1.pptx`.

Walk through three phases:

1. **Request** — a platform age-gates content and routes an Age Verification Request to OpenVerify.
2. **Issuance** — the user wallet collects government ID + selfie; Issuance produces an `ageOver18` credential.
3. **Presentation** — the wallet returns a ZKP; OpenVerify checks trust/revocation and returns a decision to the platform.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Next.js (defaults to port **3457**).

## How to use

- Use **Back / Continue** (or each step’s primary action) to move through the protocol.
- Jump phases with the **Phase 1 / 2 / 3** controls in the header.
- **Restart** returns to the age-restricted platform gate.

This is a front-end walkthrough only — no real identity, wallet, or cryptographic services are called.
