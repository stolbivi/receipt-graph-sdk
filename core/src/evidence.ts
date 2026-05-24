export type X402EvidencePhase =
  | "payment-required"
  | "payment-signature"
  | "payment-response"
  | "delivery"
  | "extension";

export interface ReceiptGraphEvidenceEnvelope<TPayload = unknown> {
  phase: X402EvidencePhase;
  observedAt: string;
  source: "client" | "server" | "facilitator" | "verifier" | "gateway" | "probe" | "catalog";
  payload: TPayload;
}

export interface PaymentRequirementSummary {
  scheme: string;
  network: string;
  amount: string;
  asset: string;
  payTo: string;
  resource?: string;
  timeoutSeconds?: number;
}
