import type { HashedEvidence } from "./redaction.js";
import type { ReceiptGraphProofLabel } from "./proof-labels.js";

export type ReceiptProjectionStatus =
  | "pending"
  | "payment-seen"
  | "settlement-observed"
  | "settlement-failed"
  | "delivered"
  | "failed";

export type MissingEvidenceLabel =
  | "payment-payload"
  | "settlement-response"
  | "delivery-evidence"
  | "chain-verification"
  | "signed-receipt"
  | "client-corroboration"
  | "server-corroboration";

export interface ReceiptProjection {
  receiptId: string;
  status: ReceiptProjectionStatus;
  resourceUrl: string;
  serviceName?: string;
  description?: string;
  tags?: string[];
  iconUrl?: string;
  scheme?: string;
  network?: string;
  amount?: string;
  asset?: string;
  payTo?: string;
  timeoutSeconds?: number;
  paymentIdentifierHash?: HashedEvidence;
  paymentSignatureHash?: HashedEvidence;
  settlementSuccess?: boolean;
  transaction?: string;
  payer?: string;
  settlementAmount?: string;
  errorReason?: string;
  requestBodyHash?: HashedEvidence;
  responseBodyHash?: HashedEvidence;
  latencyMs?: number;
  proofLabels: ReceiptGraphProofLabel[];
  missingEvidence: MissingEvidenceLabel[];
  createdAt: string;
  updatedAt: string;
}
