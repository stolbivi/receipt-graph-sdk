# `@receipt-graph/mcp`

MCP tools for collecting and consuming public x402 server evidence.

## Tool Surface

- `receiptgraph_evidence_collector`
- `receiptgraph_query`
- `receiptgraph_reputation`
- `receiptgraph_verify`
- `receiptgraph_compare`
- `receiptgraph_inspect`

## Product Boundary

The MCP package may maintain a local evidence buffer for retry/export, but it
should not become a hosted private client account, wallet manager, or spend
governance product.
