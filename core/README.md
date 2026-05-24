# `@receipt-graph/core`

Published shared x402 evidence and proof primitives.

This package should not depend on databases, HTTP frameworks, wallets, or UI
code.

## Responsibilities

- decode and validate `PAYMENT-REQUIRED`
- normalize selected payment requirements
- hash or redact `PAYMENT-SIGNATURE`
- decode and validate `PAYMENT-RESPONSE`
- model x402 extension artifacts by extension name and phase
- support `payment-identifier`
- support `offer-receipt`
- define public proof labels
- provide golden fixtures for tests

## Planned Files

```text
src/
  index.ts
  payment-required.ts
  payment-response.ts
  selected-requirement.ts
  payment-payload-evidence.ts
  extension-artifacts.ts
  offer-receipt.ts
  payment-identifier.ts
  hashing.ts
  redaction.ts
  fixtures.ts
```
