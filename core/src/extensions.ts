import type { HashedEvidence } from "./redaction.js";

export const X402_EXTENSION_PAYMENT_IDENTIFIER = "payment-identifier" as const;
export const X402_EXTENSION_OFFER_RECEIPT = "offer-receipt" as const;

export type X402WellKnownExtension =
  | typeof X402_EXTENSION_PAYMENT_IDENTIFIER
  | typeof X402_EXTENSION_OFFER_RECEIPT;

export interface X402PaymentIdentifierExtension {
  name: typeof X402_EXTENSION_PAYMENT_IDENTIFIER;
  phase: "challenge" | "payload" | "settlement";
  identifierHash: HashedEvidence;
}

export interface X402OfferReceiptExtension {
  name: typeof X402_EXTENSION_OFFER_RECEIPT;
  phase: "challenge" | "settlement";
  artifactHash: HashedEvidence;
  artifactType: "signed-offer" | "signed-receipt";
}
