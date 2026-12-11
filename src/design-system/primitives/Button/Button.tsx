import type { MouseEventHandler, ReactNode } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'accent' | 'secondary';

interface ButtonBaseProps {
  /** primary = ink fill (default action), accent = mint fill, secondary = ink outline. */
  variant?: ButtonVariant;
  children: ReactNode;
}

interface ButtonAsButtonProps extends ButtonBaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

interface ButtonAsLinkProps extends ButtonBaseProps {
  /** Navigates somewhere: renders an <a>, because a link is not a button. */
  href: string;
  /** Opens in a new tab and announces it to screen readers. */
  external?: boolean;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

/**
 * The one call-to-action control. Renders a <button> for actions and an <a> for navigation.
 * No className/style: variation is by `variant` only. See RULES.md.
 */
export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const className = `${styles.root} ${styles[variant]}`;

  if (props.href !== undefined) {
    const { href, external = false, children } = props;
    return (
      <a
        className={className}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {external ? <span className="visually-hidden">, opens in a new tab</span> : null}
      </a>
    );
  }

  const { type = 'button', disabled = false, onClick, children } = props;
  return (
    <button className={className} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
