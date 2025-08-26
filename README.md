# Sound Proof PoC (Proof of Concept)

This is a Proof of Concept (PoC) implementation for the "Sound Proof" vApp idea, a privacy-preserving verification tool for online communities.

## Description

Sound Proof allows users to prove ownership of digital assets (like NFTs) to gain roles in Discord without publicly revealing their wallet address. This PoC demonstrates the core Zero-Knowledge (ZK) flow that powers this application, from client-side proof generation to server-side verification.

## Tech Stack

- **ZK Circuit:** Circom & SnarkJS
- **Backend:** Node.js, Express.js
- **Frontend:** React

## Demo

Click the image below to watch a short video demonstration of the PoC in action

[![Sound Proof PoC Demo](https://i.ibb.co.com/MkKfPVbN/Screenshot-2025-08-27-010335.png)](https://youtu.be/DWEsIFT0Qfk)

## How to Run Locally

**Prerequisites:** Node.js, Git, and Rust (for circom compilation) must be installed.

**1. Setup & Installation:**

```bash
# Clone repository
git clone https://github.com/sirkel-testnet/soundproof-poc
cd soundproof-poc

# Install dependencies untuk backend (zk-poc)
cd zk-poc
npm install

# Install dependencies untuk frontend
cd ../frontend
npm install
```

**2. Running the Application:**
You will need to run two separate terminals simultaneously.

In Terminal 1 (Backend):

```bash
# From inside the soundproof-poc/ directory
cd zk-poc
node server.js
# The server will be running at http://localhost:3000
```

In Terminal 2 (Frontend):

```bash
# From inside the soundproof-poc/ directory
cd frontend
npm start
# The React app will be running at http://localhost:3001
```

Open `http://localhost:3001` in your browser to use the application.
