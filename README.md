# OpenVerify Guided Prototype

A website-based guided simulation of the **OpenVerify** age-verification user flow from `prototype-ver1.pptx`.

You play the viewer across three surfaces:

1. **StreamHouse** — browse the catalog and hit an 18+ premiere  
2. **OpenVerify** — coordinator validates the request and later verifies the proof  
3. **Wallet** — approve the request, capture ID + selfie, store `ageOver18`, generate a ZKP  

A coach panel on the left explains each step and advances the journey.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Next.js prints (port **3457**).

## How to use

- Follow the left **guide** prompts, or click highlighted UI (for example the locked Night Harbor title).
- Phase chips in the header show Request → Issuance → Presentation progress.
- **Restart** returns to the orientation screen.

This is a front-end walkthrough only — no real identity, wallet, or cryptography runs.
