import React from 'react';
import type { TrafficWidgetProps } from '../../types/index';


/**
 * Компонент виджета пробок
 */
export const TrafficWidget: React.FC<TrafficWidgetProps> = ({ 
  city = 'Москва',
  score,
  description,
  mapUrl = '/maps',
  updateTime 
}) => {
  const scoreColor = score <= 3 ? 'green' : score <= 6 ? 'yellow' : 'red';
  
  return (
    <div className="traffic-widget">
      <div className="traffic-header">
        <h3>Пробки {city}</h3>
        <a href={mapUrl} className="traffic-link">карта</a>
      </div>
      <div className="traffic-content">
        <span className={`traffic-score traffic-score-${scoreColor}`}>
          {score} баллов
        </span>
        <span className="traffic-description">{description}</span>
      </div>
      {updateTime && <div className="traffic-update">{updateTime}</div>}
    </div>
  );
};
