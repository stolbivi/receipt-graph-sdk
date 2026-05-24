# `@receipt-graph/x402-client`

Published local client-side evidence collection for standard x402 clients.

This package observes and submits redacted evidence. It should not create wallet
policy, budget enforcement, hosted client login, or private hosted client vaults.

## Official Example Targets

- `clients/fetch`
- `clients/axios`
- `clients/advanced`
- `clients/custom`
- `clients/payment-identifier`
- `clients/offer-receipt`
- `clients/sign-in-with-x`
- `clients/batch-settlement`
- `clients/mcp`
- `clients/mcp-chatbot`
- fullstack browser and miniapp clients

## Evidence Emitted

- initial 402 status
- decoded `PAYMENT-REQUIRED`
- selected requirement
- payment signature hash
- payment identifier
- decoded `PAYMENT-RESPONSE`
- delivery observation
- response hash and latency
- local retry/export queue metadata
