# Blockchain Certificate Registry (Solidity + Web3.js)

Coursework for the MSc in *Advanced Informatics and Computing Systems – Software Development and Artificial Intelligence* (track: *Artificial Intelligence and Smart Software Applications*), Department of Informatics, University of Piraeus. Course: **Blockchain Technologies and Smart Contract Development**.

## Purpose
A smart contract and a web front-end for issuing, verifying and revoking digital certificates,
with role-based access control.

Contract `contracts/CertificateSystem.sol`:
- Roles (`enum Role`): Admin, Issuer, Holder, Verifier, RevocationOfficer, Auditor.
- `registerUser`, `issueCertificate`, `revokeCertificate`, `verifyById`, `verifyByHash`,
  `getCertificatesByHolder`, `getCertificateDetails`, `getAllCertificateIds`, `getMyRole`.
- Events for registration, issuance, verification, revocation and expiry.

`frontend/` is a plain HTML/JavaScript UI that talks to the contract through MetaMask.
`docs/usage_scenarios_and_audit.md` documents test scenarios and the Solhint audit;
`docs/README.el.md` is the original Greek README.

## Technologies
Solidity ^0.8.0, Remix IDE, Ganache, MetaMask, Web3.js 1.8, HTML/CSS/JavaScript, Solhint.

## Installation and running (local test network)
1. Start Ganache (Quickstart) and add it to MetaMask as a custom network
   (RPC `http://127.0.0.1:7545`, chain ID `1337`). Import a few Ganache test accounts.
2. In Remix, compile `contracts/CertificateSystem.sol` with a 0.8.x compiler and deploy with
   *Injected Provider – MetaMask*. The deploying account becomes Admin.
3. Put the deployed address in the `contractAddress` variable in `frontend/app.js`.
4. Serve `frontend/index.html` with a static server (e.g. VS Code Live Server).

Use test accounts only. Never use a wallet that holds real funds.
