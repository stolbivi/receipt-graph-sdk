export interface ReceiptGraphFetchOptions {
  capturePaymentRequired?: boolean;
  capturePaymentResponse?: boolean;
  captureDelivery?: boolean;
}

export function createReceiptGraphFetchOptions(options: ReceiptGraphFetchOptions = {}) {
  return {
    capturePaymentRequired: options.capturePaymentRequired ?? true,
    capturePaymentResponse: options.capturePaymentResponse ?? true,
    captureDelivery: options.captureDelivery ?? true,
  };
}
