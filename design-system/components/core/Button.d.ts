import * as React from 'react';

/**
 * @startingPoint section="Core" subtitle="Primary / accent / secondary buttons" viewport="700x140"
 */
export interface ButtonProps {
  /** Visual style */
  variant?: 'primary' | 'accent' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}
