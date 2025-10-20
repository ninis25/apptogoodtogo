type AnalyticsEvent =
  | 'app_tti'
  | 'list_fps_avg'
  | 'image_cache_hit'
  | 'view_basket'
  | 'create_reservation'
  | 'payment_success';

type AnalyticsPayload = Record<string, unknown> | undefined;

class Analytics {
  private consentGiven = false;
  private queue: Array<{ event: AnalyticsEvent | string; payload?: AnalyticsPayload }> = [];

  public setConsent(consent: boolean): void {
    this.consentGiven = consent;
    if (consent) {
      this.flush();
    }
  }

  public track(event: AnalyticsEvent | string, payload?: AnalyticsPayload): void {
    if (!this.consentGiven) {
      this.queue.push({ event, payload });
      return;
    }
    this.emit(event, payload);
  }

  private emit(event: AnalyticsEvent | string, payload?: AnalyticsPayload) {
    // Replace with real analytics SDK (e.g., PostHog/Expo Analytics)
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log('[analytics]', event, payload ?? {});
    }
  }

  public flush(): void {
    if (!this.consentGiven || this.queue.length === 0) return;
    for (const item of this.queue.splice(0)) {
      this.emit(item.event, item.payload);
    }
  }
}

export const analytics = new Analytics();


