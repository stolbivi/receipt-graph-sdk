import type { ReceiptGraphEvidenceEnvelope } from "@receipt-graph/core";

export interface LocalEvidenceBuffer {
  push(evidence: ReceiptGraphEvidenceEnvelope): void;
  drain(): ReceiptGraphEvidenceEnvelope[];
}

export function createMemoryEvidenceBuffer(): LocalEvidenceBuffer {
  const items: ReceiptGraphEvidenceEnvelope[] = [];

  return {
    push(evidence) {
      items.push(evidence);
    },
    drain() {
      return items.splice(0, items.length);
    },
  };
}
