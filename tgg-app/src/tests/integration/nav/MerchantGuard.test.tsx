import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { AppNavigator } from '../../../app/navigation/AppNavigator';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return { ...actual, useLinking: jest.fn() };
});

describe('Merchant mode guard', () => {
  it('shows customer tabs by default and can switch to merchant', async () => {
    render(<AppNavigator />);

    expect(await screen.findByText('List')).toBeTruthy();
    expect(screen.queryByText('Publish')).toBeNull();

    // open Profile and switch role
    const profile = await screen.findByText('Profile');
    fireEvent.press(profile);
    const switchRole = await screen.findByText(/Switch role/i);
    fireEvent.press(switchRole);

    expect(await screen.findByText('Publish')).toBeTruthy();
    expect(screen.queryByText('List')).toBeNull();
  });
});

