import React from 'react';
import { render } from '@testing-library/react-native';
import { Button } from '../../../components/shared/Button';

describe('Button accessibility', () => {
  it('has role button and accessibilityLabel', () => {
    const { getByA11yRole, getByA11yLabel } = render(
      <Button title="Réserver" onPress={() => {}} accessibilityLabel="Réserver ce panier" />,
    );
    expect(getByA11yRole('button')).toBeTruthy();
    expect(getByA11yLabel('Réserver ce panier')).toBeTruthy();
  });
});


