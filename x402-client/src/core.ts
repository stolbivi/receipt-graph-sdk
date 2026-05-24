import type { ReceiptGraphApiClient } from "@receipt-graph/api-client";
import type { ReceiptGraphEvidenceEnvelope } from "@receipt-graph/core";

export interface ClientEvidenceCollectorOptions {
  apiClient: ReceiptGraphApiClient;
  source?: "client";
}

export function createClientEvidenceCollector(options: ClientEvidenceCollectorOptions) {
  return {
    submit<TPayload>(evidence: Omit<ReceiptGraphEvidenceEnvelope<TPayload>, "source">) {
      return options.apiClient.submitEvidence({
        ...evidence,
        source: options.source ?? "client",
      });
    },
  };
}
