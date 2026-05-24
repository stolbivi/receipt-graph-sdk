export type ReceiptGraphProofLabel =
  | "listed"
  | "x402-valid"
  | "signed-offer"
  | "settlement-observed"
  | "chain-verified"
  | "signed-receipt"
  | "client-observed"
  | "externally-observed"
  | "corroborated"
  | "data-conflict"
  | "verification-failed";

export const receiptGraphProofLabels: readonly ReceiptGraphProofLabel[] = [
  "listed",
  "x402-valid",
  "signed-offer",
  "settlement-observed",
  "chain-verified",
  "signed-receipt",
  "client-observed",
  "externally-observed",
  "corroborated",
  "data-conflict",
  "verification-failed",
];
