/**
 * Payment API
 * Mock backend for payment processing
 */

export interface PaymentMethod {
  type: 'card' | 'crypto' | 'paypal';
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  walletAddress?: string;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed';
  paymentMethod: PaymentMethod;
  createdAt: Date;
}

// Mock payment intents database
const paymentIntents: Map<string, PaymentIntent> = new Map();

/**
 * Create a payment intent
 */
export async function createPaymentIntent(
  amount: number,
  currency: string = 'USD'
): Promise<PaymentIntent> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  const intentId = `pi_${Date.now()}`;
  
  const intent: PaymentIntent = {
    id: intentId,
    amount,
    currency,
    status: 'pending',
    paymentMethod: { type: 'card' },
    createdAt: new Date(),
  };
  
  paymentIntents.set(intentId, intent);
  
  return intent;
}

/**
 * Process payment
 */
export async function processPayment(
  intentId: string,
  paymentMethod: PaymentMethod
): Promise<PaymentIntent> {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const intent = paymentIntents.get(intentId);
  if (!intent) {
    throw new Error('Payment intent not found');
  }
  
  // Mock validation
  if (paymentMethod.type === 'card') {
    if (!paymentMethod.cardNumber || paymentMethod.cardNumber.length !== 16) {
      intent.status = 'failed';
      throw new Error('Invalid card number');
    }
    if (!paymentMethod.cardExpiry || !paymentMethod.cardCvv) {
      intent.status = 'failed';
      throw new Error('Invalid card details');
    }
  }
  
  // Simulate successful payment
  intent.status = 'processing';
  
  // Final status after processing
  await new Promise(resolve => setTimeout(resolve, 500));
  intent.status = 'succeeded';
  intent.paymentMethod = paymentMethod;
  
  return intent;
}

/**
 * Get payment intent
 */
export async function getPaymentIntent(intentId: string): Promise<PaymentIntent | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return paymentIntents.get(intentId) || null;
}

/**
 * Refund payment
 */
export async function refundPayment(intentId: string): Promise<boolean> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const intent = paymentIntents.get(intentId);
  if (!intent || intent.status !== 'succeeded') {
    return false;
  }
  
  intent.status = 'failed'; // Mark as refunded
  
  return true;
}
