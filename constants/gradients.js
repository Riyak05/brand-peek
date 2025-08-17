import { COLORS } from './colors';

export const GRADIENTS = {
  // Main radial gradient matching the image
  RADIAL_MAIN: {
    colors: [
      COLORS.GRADIENT_CENTER,    // Bright deep blue center
      COLORS.GRADIENT_MIDDLE,    // Medium blue
      COLORS.GRADIENT_EDGE,      // Dark blue
      COLORS.GRADIENT_BORDER,    // Near-black edges
    ],
    locations: [0, 0.3, 0.7, 1],
    start: { x: 0.5, y: 0.4 }, // Slightly above center as in image
    end: { x: 0.5, y: 1 },
  },
  
  // Subtle gradient for brand detail screen
  SUBTLE: {
    colors: [
      COLORS.BACKGROUND_PRIMARY,
      COLORS.BACKGROUND_SECONDARY,
    ],
    locations: [0, 1],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  
  // Button gradient
  BUTTON: {
    colors: [
      COLORS.BUTTON_PRIMARY,
      COLORS.BUTTON_SECONDARY,
    ],
    locations: [0, 1],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },
};
