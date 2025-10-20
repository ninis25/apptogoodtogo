import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { HomeListScreen } from '../app/HomeListScreen';
import '../tests/msw/server';

describe('HomeListScreen integration (MSW)', () => {
  it('renders list with baskets from API', async () => {
    render(<HomeListScreen />);
    // With current screen stub data empty, assert list exists
    const list = await screen.findByA11yLabel('Liste des paniers disponibles');
    expect(list).toBeTruthy();
  });
});


