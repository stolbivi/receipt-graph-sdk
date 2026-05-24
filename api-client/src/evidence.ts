import type { ReceiptGraphEvidenceEnvelope } from "@receipt-graph/core";

export interface ReceiptGraphApiClientOptions {
  baseUrl: string;
  fetch?: typeof fetch;
}

export interface EvidenceSubmitResult {
  receiptId?: string;
  accepted: boolean;
}

export interface ReceiptGraphApiClient {
  submitEvidence<TPayload>(evidence: ReceiptGraphEvidenceEnvelope<TPayload>): Promise<EvidenceSubmitResult>;
}

export function createReceiptGraphApiClient(options: ReceiptGraphApiClientOptions): ReceiptGraphApiClient {
  const fetchImpl = options.fetch ?? fetch;

  return {
    async submitEvidence(evidence) {
      const response = await fetchImpl(new URL("/v1/evidence/submit", options.baseUrl), {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(evidence),
      });

      if (!response.ok) {
        throw new Error(`ReceiptGraph evidence submit failed with HTTP ${response.status}`);
      }

      return (await response.json()) as EvidenceSubmitResult;
    },
  };
}
