import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/shared/Text';

type ErrorBoundaryState = { hasError: boolean; error?: Error };

export class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error) {
    // Hook for reporting: Sentry/PostHog etc.
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.error('Uncaught error', error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text weight="bold" style={{ fontSize: 18, marginBottom: 8 }}>Une erreur est survenue</Text>
          <Text style={{ color: '#6c757d', textAlign: 'center' }}>Veuillez relancer l'application.</Text>
        </View>
      );
    }
    return this.props.children as React.ReactNode;
  }
}



