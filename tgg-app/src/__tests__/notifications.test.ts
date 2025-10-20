import { scheduleReservationReminder, updateReservationReminder, cancelReservationReminder } from '../lib/notifications';

jest.mock('expo-notifications', () => ({
  scheduleNotificationAsync: jest.fn(async () => 'notif-1'),
  cancelScheduledNotificationAsync: jest.fn(async () => {}),
}));

describe('notifications', () => {
  it('schedules and cancels', async () => {
    const id = await scheduleReservationReminder({ reservationId: 'r1', title: 'Rappel', body: 'Retrait bientôt', triggerDate: new Date() });
    expect(id).toBe('notif-1');
    await cancelReservationReminder(id);
  });
  it('updates by cancel+schedule', async () => {
    const id = await updateReservationReminder('notif-1', { reservationId: 'r1', title: 'Rappel', body: 'Retrait', triggerDate: new Date(Date.now() + 1000) });
    expect(id).toBe('notif-1');
  });
});


