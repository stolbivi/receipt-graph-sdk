export interface ReceiptGraphServerClaimConfig {
  origin: string;
  controller: string;
  resources?: string[];
}

export interface ReceiptGraphClaimDocument extends ReceiptGraphServerClaimConfig {
  issuedAt: string;
  expiresAt?: string;
  signature?: string;
}
