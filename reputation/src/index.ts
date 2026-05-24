import type { ReceiptGraphProofLabel } from "@receipt-graph/core";

export interface ReputationScoreInput {
  labels: ReceiptGraphProofLabel[];
  evidenceCount: number;
  failureCount?: number;
  disputeCount?: number;
}

export interface ReputationScore {
  score: number;
  labels: ReceiptGraphProofLabel[];
}
