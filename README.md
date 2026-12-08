# OpenVerify Guided Prototype

Website simulation of the **OpenVerify** age-verification user flows from the INFO 4190 final report (section 6.2 new user, section 6.3 returning user).

## What it walks through

**New user (section 6.2)**  
StreamHouse age gate -> wallet route (ID + selfie) -> consent -> on-device capture & checks -> discard images/DoB -> AnonCreds issuance -> ask again -> presentation request (nonce, `ageOver18`, `validUntil`, chosen verifier) -> trust-registry check -> ZKP -> verifier (did:prism) -> unlock

**Returning user (section 6.3)**  
After the first unlock, choose **Try as returning user** to skip issuance and go straight to presentation.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Next.js prints (port **3457**).

Front-end walkthrough only - no real identity, wallet, or cryptography.
