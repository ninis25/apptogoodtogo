jest.mock('sentry-expo', () => ({ init: jest.fn() }));
import * as Sentry from 'sentry-expo';
import { initSentry } from '../lib/observability';

describe('initSentry', () => {
  it('does not init in dev', () => {
    initSentry(true, 'dsn');
    expect(Sentry.init).not.toHaveBeenCalled();
  });
  it('inits in prod', () => {
    initSentry(false, 'dsn');
    expect(Sentry.init).toHaveBeenCalled();
  });
});


