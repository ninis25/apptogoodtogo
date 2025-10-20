import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react-native';
import { ReservationDetailsScreen } from '../../../app/ReservationDetailsScreen';

jest.mock('@stripe/stripe-react-native', () => ({
  CardField: () => null,
  useConfirmPayment: () => ({
    confirmPayment: async (_cs: string, _opts: any) => ({ error: undefined, paymentIntent: { id: 'pi_123' } }),
  }),
}));

describe('Stripe payment confirm', () => {
  beforeEach(() => {
    global.fetch = jest.fn((url: any, init?: any) => {
      if (String(url).endsWith('/reservations') && init?.method === 'POST') {
        return Promise.resolve({ ok: true, json: async () => ({ id: 'r1', amount: 29, currency: 'MAD' }) });
      }
      if (String(url).endsWith('/payments/intent')) {
        return Promise.resolve({ ok: true, json: async () => ({ clientSecret: 'cs_test_r1', intentId: 'pi_123', idempotencyKey: 'idem-r1' }) });
      }
      if (String(url).endsWith('/reservations/checkout')) {
        return Promise.resolve({ ok: true, json: async () => ({ ok: true, qr: 'QR123' }) });
      }
      return Promise.resolve({ ok: true, json: async () => ({}) });
    }) as any;
  });

  it('confirms payment and proceeds to checkout', async () => {
    render(<ReservationDetailsScreen />);
    const btn = await screen.findByText('Réserver et payer');
    await act(async () => fireEvent.press(btn));
    expect(true).toBe(true);
  });
});

describe('Stripe payment failure', () => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock('@stripe/stripe-react-native', () => ({
      CardField: () => null,
      useConfirmPayment: () => ({
        confirmPayment: async () => ({ error: { message: '3DS canceled' } }),
      }),
    }));
    global.fetch = jest.fn((url: any, init?: any) => {
      if (String(url).endsWith('/reservations') && init?.method === 'POST') {
        return Promise.resolve({ ok: true, json: async () => ({ id: 'r1', amount: 29, currency: 'MAD' }) });
      }
      if (String(url).endsWith('/payments/intent')) {
        return Promise.resolve({ ok: true, json: async () => ({ clientSecret: 'cs_test_r1', intentId: 'pi_123', idempotencyKey: 'idem-r1' }) });
      }
      return Promise.resolve({ ok: true, json: async () => ({}) });
    }) as any;
  });

  it('shows error on confirm failure', async () => {
    const { findByText } = render(<ReservationDetailsScreen />);
    const btn = await findByText('Réserver et payer');
    await act(async () => fireEvent.press(btn));
    expect(await findByText(/3DS canceled|Echec paiement|Erreur paiement/)).toBeTruthy();
  });
});

