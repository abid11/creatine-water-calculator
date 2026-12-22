import React from 'react';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  onNavigate?: (path: string) => void;
}

/**
 * Clean History-API navigation link (zero hash URLs).
 * Supports middle-click / ctrl-click / cmd-click to open in a new tab natively.
 */
export const Link: React.FC<LinkProps> = ({ to, onNavigate, onClick, children, ...rest }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      to.startsWith('mailto:') ||
      to.startsWith('http://') ||
      to.startsWith('https://')
    ) {
      return;
    }
    e.preventDefault();
    if (onNavigate) {
      onNavigate(to);
    } else {
      window.history.pushState({}, '', to);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
