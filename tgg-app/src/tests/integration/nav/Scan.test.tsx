import React from 'react';
import { render, screen, act } from '@testing-library/react-native';
import { ScanScreen } from '../../../app/merchant/ScanScreen';

// Mock BarCodeScanner permission and scanning
jest.mock('expo-barcode-scanner', () => ({
  BarCodeScanner: ({ onBarCodeScanned }: any) => {
    React.useEffect(() => {
      // auto grant permission in component logic, we only need to call handler via test
    }, []);
    return null;
  },
  BarCodeScannerResult: jest.fn(),
  requestPermissionsAsync: async () => ({ status: 'granted' }),
}));

beforeEach(() => {
  global.fetch = jest.fn();
});

describe('ScanScreen', () => {
  it('shows success on valid QR', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => ({ status: 'ok' }) });
    render(<ScanScreen />);
    const { BarCodeScanner } = require('expo-barcode-scanner');
    await act(async () => {
      await (BarCodeScanner as any).mock.calls[0][0].onBarCodeScanned({ data: 'OK' });
    });
    expect(screen.getByText('Success')).toBeTruthy();
  });

  it('shows invalid on failure', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, json: async () => ({ status: 'invalid' }) });
    render(<ScanScreen />);
    const { BarCodeScanner } = require('expo-barcode-scanner');
    await act(async () => {
      await (BarCodeScanner as any).mock.calls[0][0].onBarCodeScanned({ data: 'BAD' });
    });
    expect(screen.getByText('Invalid')).toBeTruthy();
  });
});

