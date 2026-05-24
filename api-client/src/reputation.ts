import type { ReceiptGraphProofLabel } from "@receipt-graph/core";

export interface ServerReputationSummary {
  serverId: string;
  labels: ReceiptGraphProofLabel[];
  evidenceCount: number;
  failureRate?: number;
  updatedAt: string;
}
