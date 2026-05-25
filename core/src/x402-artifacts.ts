import type { HashedEvidence } from "./redaction.js";

export interface X402ResourceMeta {
  url: string;
  serviceName?: string;
  description?: string;
  tags?: string[];
  iconUrl?: string;
}

export interface X402SelectedRequirementEvidence {
  scheme: string;
  network: string;
  amount: string;
  asset: string;
  payTo: string;
  timeoutSeconds?: number;
  extra?: unknown;
}

export interface X402PaymentRequiredEvidence {
  x402Version: number;
  resource: X402ResourceMeta;
  accepts: X402SelectedRequirementEvidence[];
}

export interface X402PaymentPayloadEvidence {
  phase: "payment-signature";
  paymentSignatureHash: HashedEvidence;
  paymentIdentifierHash?: HashedEvidence;
  safeMetadata?: Record<string, unknown>;
}

export interface X402ExtensionArtifactEvidence {
  name: string;
  phase: "challenge" | "payload" | "settlement";
  payloadHash?: HashedEvidence;
  sanitizedPayload?: unknown;
  understood: boolean;
  warnings: string[];
}

export interface X402SettlementResponseEvidence {
  success: boolean;
  transaction?: string;
  network?: string;
  payer?: string;
  amount?: string;
  errorReason?: string;
  extensions: X402ExtensionArtifactEvidence[];
}

export interface X402DeliveryObservationEvidence {
  resourceUrl: string;
  statusCode?: number;
  observedAt: string;
  responseBodyHash?: HashedEvidence;
  latencyMs?: number;
}

export type ArtifactVerificationStatus = "not-checked" | "valid" | "invalid";

export interface X402SignedOfferArtifact {
  artifactHash: HashedEvidence;
  verificationStatus: ArtifactVerificationStatus;
  signer: string | null;
}

export interface X402SignedReceiptArtifact {
  artifactHash: HashedEvidence;
  verificationStatus: ArtifactVerificationStatus;
  signer: string | null;
}
