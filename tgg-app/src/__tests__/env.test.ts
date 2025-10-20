describe('env validation', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('loads with dev defaults if missing', async () => {
    process.env.EXPO_PUBLIC_API_BASE = '' as any;
    const { env } = await import('../constants/env');
    expect(env.EXPO_PUBLIC_API_BASE).toMatch(/http/);
  });

  it('throws when invalid values provided', async () => {
    process.env.EXPO_PUBLIC_API_BASE = 'not-a-url';
    await expect(import('../constants/env')).rejects.toThrow(/Env validation failed/);
  });
});


