import React from 'react';
import type { ServiceType } from '../../types/index';


/**
 * Компонент отдельной ссылки на сервис.
 * Отображает иконку и название сервиса.
 * Переиспользуется в блоке ServiceLinks.
 */
export const ServiceLink: React.FC<ServiceType> = ({ 
  name, 
  icon, 
  url,
  isActive = false 
}) => {
  return (
    <a href={url} className={`service-link ${isActive ? 'active' : ''}`}>
      <span className="service-icon">{icon}</span>
      <span className="service-name">{name}</span>
    </a>
  );
};
