export interface ReceiptGraphAxiosOptions {
  capturePaymentRequired?: boolean;
  capturePaymentResponse?: boolean;
  captureDelivery?: boolean;
}

export function createReceiptGraphAxiosOptions(options: ReceiptGraphAxiosOptions = {}) {
  return {
    capturePaymentRequired: options.capturePaymentRequired ?? true,
    capturePaymentResponse: options.capturePaymentResponse ?? true,
    captureDelivery: options.captureDelivery ?? true,
  };
}
