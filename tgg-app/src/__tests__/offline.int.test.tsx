import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { HomeListScreen } from '../app/HomeListScreen';

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: (cb: any) => {
    cb({ isConnected: false }); // simulate offline
    return () => {};
  },
}));

describe('Offline badges', () => {
  it('shows offline badge', async () => {
    render(<HomeListScreen />);
    expect(await screen.findByA11yLabel('badge-offline')).toBeTruthy();
  });
});


