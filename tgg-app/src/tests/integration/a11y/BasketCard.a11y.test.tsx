import React from 'react';
import { render } from '@testing-library/react-native';
import { BasketCard } from '../../../components/BasketCard';

describe('BasketCard accessibility', () => {
  it('exposes a button role and composed label', () => {
    const { getByA11yRole, getByA11yLabel } = render(
      <BasketCard
        id="b1"
        title="Panier Anti-Gaspi"
        dealPrice={29}
        originalPrice={80}
        pickupWindow="18:00-19:00"
        onPress={() => {}}
      />,
    );
    expect(getByA11yRole('button')).toBeTruthy();
    expect(getByA11yLabel(/Panier Anti-Gaspi/)).toBeTruthy();
  });
});


