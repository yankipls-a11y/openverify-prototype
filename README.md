# OpenVerify Guided Prototype

Interactive website prototype of the **OpenVerify** age-verification user flow (INFO 4190). It walks through a new-user credential path and a returning-user presentation path using a simulated StreamHouse platform, wallet, issuer, and verifier.

This is a front-end walkthrough only. No real identity documents, biometrics, wallets, or cryptography are used.

## Group members

| Name | Student ID |
| --- | --- |
| Mahek Aneja | 100415717 |
| Aiyanna (Yani) Tiangco | 100447113 |
| Liam Harder | 100376013 |
| Orion Jamal | 100450317 |

## Prerequisites

Install these before cloning and running the project:

1. **Node.js** 20 LTS or newer ([nodejs.org](https://nodejs.org/))
2. **npm** (comes with Node.js)
3. **Git** ([git-scm.com](https://git-scm.com/))
4. A modern browser (Chrome, Firefox, Edge, or Safari)

Optional check in a terminal:

```bash
node -v
npm -v
git --version
```

## Install and run locally

1. Clone the repository and open the project folder:

```bash
git clone <your-github-repo-url>
cd openverify-prototype
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the app in your browser:

- Go to [http://localhost:3457](http://localhost:3457)
- If that address does not load, check the terminal for the exact URL Next.js printed

Stop the server with `Ctrl+C` in the terminal.

## Other useful commands

```bash
npm run build   # production build
npm run start   # serve the production build on port 3457
npm run lint    # run ESLint
```

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui

## How to use the prototype

1. Click through the guided steps on the left rail.
2. Complete the new-user path (consent, simulated ID/selfie checks, issuance, then presentation).
3. At the end, choose **Try as returning user** to skip issuance and go straight to presentation.
