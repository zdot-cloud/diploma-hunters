/**
 * Pluggable payment provider registry.
 *
 * v1 ships two MANUAL providers (bKash / Nagad send-money + admin verification).
 * Future gateways (bKash Tokenized API, Nagad API, SSLCommerz, Stripe…) implement
 * the same interface with kind = 'gateway' and provide `initiate()` / `handleCallback()`.
 * The Order model is provider-agnostic; Payment rows record which provider was used.
 */
import type { PaymentSettings } from '@/lib/services/settings';

export type PaymentProviderKind = 'manual' | 'gateway';

export interface PaymentMethodInfo {
  key: string;
  label: string;
  kind: PaymentProviderKind;
  brandColor: string;
  accountNumber?: string;
  accountType?: string;
  instructions?: string;
  enabled: boolean;
}

export interface PaymentProvider {
  key: string;
  label: string;
  kind: PaymentProviderKind;
  brandColor: string;
  /** Public info shown at checkout (from admin-configured settings) */
  describe(settings: PaymentSettings): PaymentMethodInfo;
  /** Validate a manual transaction id format */
  validateTransactionId?(trxId: string): boolean;
  // Gateway providers (future):
  // initiate?(order: Order): Promise<{ redirectUrl: string }>;
  // handleCallback?(req: Request): Promise<{ orderId: string; success: boolean; transactionId: string }>;
}

const TRX = /^[A-Za-z0-9]{6,20}$/;

export const bkashManual: PaymentProvider = {
  key: 'bkash_manual',
  label: 'bKash',
  kind: 'manual',
  brandColor: '#E2136E',
  describe: (s) => ({
    key: 'bkash_manual',
    label: 'bKash',
    kind: 'manual',
    brandColor: '#E2136E',
    accountNumber: s.bkash.number,
    accountType: s.bkash.accountType,
    instructions: s.bkash.instructions,
    enabled: s.bkash.enabled && !!s.bkash.number,
  }),
  validateTransactionId: (t) => TRX.test(t),
};

export const nagadManual: PaymentProvider = {
  key: 'nagad_manual',
  label: 'Nagad',
  kind: 'manual',
  brandColor: '#EC1C24',
  describe: (s) => ({
    key: 'nagad_manual',
    label: 'Nagad',
    kind: 'manual',
    brandColor: '#EC1C24',
    accountNumber: s.nagad.number,
    accountType: s.nagad.accountType,
    instructions: s.nagad.instructions,
    enabled: s.nagad.enabled && !!s.nagad.number,
  }),
  validateTransactionId: (t) => TRX.test(t),
};

const registry: Record<string, PaymentProvider> = {
  [bkashManual.key]: bkashManual,
  'bkash': bkashManual,
  'BKASH': bkashManual,
  [nagadManual.key]: nagadManual,
  'nagad': nagadManual,
  'NAGAD': nagadManual,
};

export function getPaymentProvider(key: string): PaymentProvider | null {
  const norm = String(key || '').toLowerCase().trim();
  if (norm === 'bkash' || norm === 'bkash_manual') return bkashManual;
  if (norm === 'nagad' || norm === 'nagad_manual') return nagadManual;
  return registry[key] ?? null;
}

export function listPaymentMethods(settings: PaymentSettings): PaymentMethodInfo[] {
  return Object.values(registry).map((p) => p.describe(settings));
}

export function paymentProviderLabel(key: string) {
  return registry[key]?.label ?? key;
}

export const PAYMENT_PROVIDER_KEYS = Object.keys(registry) as [string, ...string[]];
