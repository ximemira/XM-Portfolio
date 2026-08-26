import React from 'react';

export const NavLink = ({ href, children, ...props }) => (
  <a
    href={href}
    style={{
      color: 'var(--color-text)',
      textDecoration: 'none',
      fontSize: 'var(--font-size-body)',
      fontWeight: 'var(--weight-body)',
      transition: 'color 200ms ease',
      position: 'relative',
      display: 'inline-block',
      ...props.style
    }}
    {...props}
  >
    {children}
  </a>
);
