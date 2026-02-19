import React from 'react';
import type { FooterProps } from '../../types/index';


/**
 * Компонент нижней части сайта
 */
export const Footer: React.FC<FooterProps> = ({ 
  copyright = '',
  links = [],
  year = new Date().getFullYear()
}) => {
  return (
    <footer className="footer">
      <div className="footer-links">
        {links.map((link, index) => (
          <React.Fragment key={index}>
            <a href={link.url} className="footer-link">{link.label}</a>
            {index < links.length - 1 && <span className="footer-separator">•</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="footer-copyright">
        © {year} {copyright}
      </div>
    </footer>
  );
};
