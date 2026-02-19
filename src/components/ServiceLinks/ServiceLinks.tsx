import React, { useState } from 'react';
import { ServiceLink } from '../ServiceLink/ServiceLink';
import type { ServiceLinksProps } from '../../types/index';


/**
 * Компонент блока ссылок на сервисы Яндекса
 * Отображает иконки и названия популярных сервисов в виде сетки
 * Показывает только 6 сервисов, остальные скрыты в "Еще"
 */
export const ServiceLinks: React.FC<ServiceLinksProps> = ({ 
  services = [],
  columns = 6
}) => {
  const [showAll, setShowAll] = useState(false);
  
  const visibleServices = showAll ? services : services.slice(0, 6);
  const hasMoreServices = services.length > 6;

  return (
    <div className="service-links-wrapper">
      <div 
        className="service-links" 
        style={{ 
          gridTemplateColumns: `repeat(${columns}, 1fr)` 
        }}
      >
        {visibleServices.map(service => (
          <ServiceLink
            key={service.id}
            id={service.id}
            name={service.name}
            icon={service.icon}
            url={service.url}
            isActive={service.isActive}
          />
        ))}
      </div>
      
      {hasMoreServices && !showAll && (
        <button 
          className="service-links-more"
          onClick={() => setShowAll(true)}
        >
          Еще
        </button>
      )}
    </div>
  );
};
