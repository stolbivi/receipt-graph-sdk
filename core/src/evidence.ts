import type { RedactionSummary } from "./redaction.js";

export type X402EvidencePhase =
  | "payment-required"
  | "payment-signature"
  | "payment-response"
  | "delivery"
  | "extension";

export type ReceiptGraphEvidenceSource =
  | "client"
  | "server"
  | "facilitator"
  | "verifier"
  | "gateway"
  | "probe"
  | "catalog";

export interface ReceiptGraphEvidenceEnvelope<TPayload = unknown> {
  schemaVersion: 1;
  phase: X402EvidencePhase;
  source: ReceiptGraphEvidenceSource;
  observedAt: string;
  receiptId?: string;
  payload: TPayload;
  redaction: RedactionSummary;
}
