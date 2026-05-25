import type { RedactionSummary } from "./redaction.js";
import type { ReceiptGraphProofLabel } from "./proof-labels.js";
import type { MissingEvidenceLabel } from "./receipt-projection.js";
import type {
  X402PaymentRequiredEvidence,
  X402SelectedRequirementEvidence,
  X402PaymentPayloadEvidence,
  X402SettlementResponseEvidence,
  X402DeliveryObservationEvidence,
  X402ExtensionArtifactEvidence,
  X402SignedOfferArtifact,
  X402SignedReceiptArtifact,
} from "./x402-artifacts.js";

export interface ProofReportArtifacts {
  paymentRequired?: X402PaymentRequiredEvidence;
  selectedRequirement?: X402SelectedRequirementEvidence;
  paymentPayload?: X402PaymentPayloadEvidence;
  settlementResponse?: X402SettlementResponseEvidence;
  delivery?: X402DeliveryObservationEvidence;
  extensions: X402ExtensionArtifactEvidence[];
  signedOffer?: X402SignedOfferArtifact;
  signedReceipt?: X402SignedReceiptArtifact;
}

export interface ProofReport {
  receiptId: string;
  normalizedArtifacts: ProofReportArtifacts;
  labelsEarned: ReceiptGraphProofLabel[];
  labelsMissing: ReceiptGraphProofLabel[];
  warnings: string[];
  redactionSummary: RedactionSummary;
  unsupportedExtensions: string[];
  sourceEvidenceIds: string[];
  missingEvidence: MissingEvidenceLabel[];
}
