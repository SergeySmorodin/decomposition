import React from 'react';
import type { WeatherWidgetProps } from '../../types/index';


/**
 * Компонент виджета погоды
 * Отображает текущую погоду в городе, иконку, температуру и прогноз на день
 */
export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ 
  city = 'Москва',
  temperature,
  condition,
  icon,
  details = []
}) => {
  return (
    <div className="weather-widget">
      <div className="weather-header">
        <h3>{city}</h3>
      </div>
      <div className="weather-main">
        <span className="weather-icon">{icon}</span>
        <span className="weather-temperature">{temperature}°</span>
        <span className="weather-condition">{condition}</span>
      </div>
      <div className="weather-details">
        {details.map((detail, index) => (
          <div key={index} className="weather-detail">
            <span className="detail-label">{detail.label}:</span>
            <span className="detail-value">{detail.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
