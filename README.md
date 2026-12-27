# Guestbook

A tiny Base dApp: sign a short note and the entry counter goes up. All entries live onchain forever.

**Live URL:** https://bafybeibdq66baztn72txzusxee7dcnemwl6bhjbc4wnnjofysaopbb57yy.ipfs.community.bgipfs.com/

## Contract

| Network | Address | Basescan |
|---------|---------|---------|
| Base (8453) | `0x2e50a70268b00cb706097879939d974e17a346ad` | [View](https://basescan.org/address/0x2e50a70268b00cb706097879939d974e17a346ad) |

## Architecture

- **`packages/foundry/contracts/Guestbook.sol`** — permissionless guestbook contract
- **`packages/nextjs/`** — Scaffold-ETH 2 frontend (Next.js, RainbowKit, Viem, DaisyUI)

### Contract Interface

```solidity
function sign(string calldata note) external        // leave a note, emits Entry event
function read() external view returns (string, uint256)  // title + entry count
function entries() external view returns (uint256)       // total entries
function lastNote(address) external view returns (string) // last note by address
event Entry(address indexed author, uint256 count, string note)
```

## Run Locally

```bash
yarn install
yarn test                          # confirm Guestbook tests pass
yarn chain                         # start local anvil
yarn deploy                        # deploy to local chain
yarn start                         # Next.js at http://localhost:3000
```

## Deploy Your Own

```bash
source .env                        # load PRIVATE_KEY, ALCHEMY_API_KEY
yarn deploy --network base         # deploy to Base mainnet
```

Then build and publish to IPFS:

```bash
NEXT_PUBLIC_IPFS_BUILD=true \
  NEXT_PUBLIC_PRODUCTION_URL=https://<CID>.ipfs.community.bgipfs.com \
  yarn next:build
npx bgipfs upload packages/nextjs/out
```
