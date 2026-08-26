import React from 'react';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  [key: string]: any;
}

export const NavLink: React.FC<NavLinkProps>;
