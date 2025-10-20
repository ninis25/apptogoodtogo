import React from 'react';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export const RestaurantIcon: React.FC<IconProps> = ({ size = 24, color = '#e74c3c' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
  </Svg>
);

export const BakeryIcon: React.FC<IconProps> = ({ size = 24, color = '#f39c12' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    <Path d="M8 12h8v2H8z"/>
  </Svg>
);

export const CoffeeIcon: React.FC<IconProps> = ({ size = 24, color = '#8b4513' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-2h2c1.11 0 2-.9 2-2V5c0-1.11-.89-2-2-2zm0 4h-2V5h2v2zm-2 6H8V7h10v6z"/>
    <Path d="M2 21h16v2H2z"/>
  </Svg>
);

export const GroceryIcon: React.FC<IconProps> = ({ size = 24, color = '#27ae60' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M7 4V2c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v2h5c.6 0 1 .4 1 1s-.4 1-1 1h-1v13c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V6H2c-.6 0-1-.4-1-1s.4-1 1-1h5zM9 4h6V2H9v2z"/>
    <Path d="M9 8h2v8H9V8zm4 0h2v8h-2V8z"/>
  </Svg>
);

export const SushiIcon: React.FC<IconProps> = ({ size = 24, color = '#e67e22' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Circle cx="6" cy="6" r="2"/>
    <Circle cx="18" cy="6" r="2"/>
    <Circle cx="6" cy="18" r="2"/>
    <Circle cx="18" cy="18" r="2"/>
    <Path d="M8 8h8v8H8z"/>
  </Svg>
);

export const SandwichIcon: React.FC<IconProps> = ({ size = 24, color = '#f1c40f' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Rect x="3" y="8" width="18" height="8" rx="1"/>
    <Rect x="3" y="6" width="18" height="2" rx="1"/>
    <Rect x="3" y="16" width="18" height="2" rx="1"/>
    <Path d="M8 10h8v4H8z"/>
  </Svg>
);

export const DessertIcon: React.FC<IconProps> = ({ size = 24, color = '#e91e63' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
  </Svg>
);

export const MeatIcon: React.FC<IconProps> = ({ size = 24, color = '#c0392b' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </Svg>
);

export const BioIcon: React.FC<IconProps> = ({ size = 24, color = '#27ae60' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    <Circle cx="12" cy="12" r="3"/>
  </Svg>
);

export const getCategoryIcon = (category?: string) => {
  switch (category) {
    case 'plat_principal':
    case 'menu':
      return RestaurantIcon;
    case 'pain':
    case 'viennoiserie':
      return BakeryIcon;
    case 'cafe':
    case 'brunch':
      return CoffeeIcon;
    case 'charcuterie':
    case 'fromage':
    case 'epices':
    case 'bio':
    case 'sans_gluten':
    case 'vegan':
    case 'superaliments':
      return GroceryIcon;
    case 'sushi':
    case 'ramen':
    case 'noodles':
    case 'bowl':
      return SushiIcon;
    case 'sandwich':
      return SandwichIcon;
    case 'patisserie':
    case 'dessert':
    case 'gateau':
      return DessertIcon;
    case 'viande':
    case 'volaille':
    case 'saucisse':
      return MeatIcon;
    default:
      return RestaurantIcon;
  }
};
