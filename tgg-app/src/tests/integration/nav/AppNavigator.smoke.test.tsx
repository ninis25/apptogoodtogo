import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { AppNavigator } from '../../../app/navigation/AppNavigator';

describe('AppNavigator', () => {
  it('renders tabs and switches', async () => {
    const { getByText, findByText } = render(<AppNavigator />);
    await findByText('List');
    // Switch to Map tab
    fireEvent.press(getByText('Map'));
    await findByText('Map');
  });
});


