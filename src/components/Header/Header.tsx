import React from 'react';


interface HeaderProps {
    activeSection?: string;
    sections?: Array<{ id: string; label: string; url: string }>;
    services?: Array<{ id: string; label: string; url: string }>;
  }
  
  /**
 * Компонент шапки сайта
 * Содержит навигацию по разделам новостей
 * Содержит навигацию по разделам сервиса
 * Принимает пропсы для настройки активного раздела
 */
  export const Header: React.FC<HeaderProps> = ({ 
    activeSection = 'now',
    sections = [],
    services = []
  }) => {
    return (
      <header className="header">
        <nav className="header-nav">
          {sections.map(section => (
            <a key={section.id} href={section.url} className={section.id === activeSection ? 'active' : ''}>
              {section.label}
            </a>
          ))}
        </nav>
        <div className="header-services">
          {services.map(service => (
            <a key={service.id} href={service.url}>{service.label}</a>
          ))}
        </div>
      </header>
    );
  };
  