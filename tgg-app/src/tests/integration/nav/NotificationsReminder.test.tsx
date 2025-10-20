import React from 'react';
import { render, act } from '@testing-library/react-native';
import { ReservationsScreen } from '../../../app/ReservationsScreen';
import { ReservationDetailsScreen } from '../../../app/ReservationDetailsScreen';

jest.mock('expo-notifications', () => ({
  scheduleNotificationAsync: jest.fn(async () => 'notif_1'),
  cancelScheduledNotificationAsync: jest.fn(async () => {}),
  getPermissionsAsync: jest.fn(async () => ({ status: 'granted' })),
  requestPermissionsAsync: jest.fn(async () => ({ status: 'granted' })),
  setNotificationHandler: jest.fn(),
}));

describe('Reservation reminders', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-09-16T12:00:00Z'));
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('schedules reminders for paid reservations and cancels otherwise', async () => {
    global.fetch = jest.fn((url: any) => {
      if (String(url).endsWith('/reservations')) {
        return Promise.resolve({ ok: true, json: async () => ([
          { id: 'r1', status: 'pending', pickupStart: new Date(Date.now() + 60*60*1000).toISOString() },
          { id: 'r2', status: 'paid', qr: 'QR123', pickupStart: new Date(Date.now() + 30*60*1000).toISOString() },
        ]) });
      }
      return Promise.resolve({ ok: true, json: async () => ({}) });
    }) as any;

    const Notifications = require('expo-notifications');

    render(<ReservationsScreen />);
    await act(async () => {});

    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(1);
    expect(Notifications.cancelScheduledNotificationAsync).toHaveBeenCalledTimes(0);
  });
});

