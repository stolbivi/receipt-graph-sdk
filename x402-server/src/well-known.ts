import type { ReceiptGraphClaimDocument } from "./claim.js";

export interface ReceiptGraphWellKnownDocument {
  receiptGraphVersion: 2;
  claim?: ReceiptGraphClaimDocument;
  proofPurpose?: "server-claim" | "resource-metadata";
}
