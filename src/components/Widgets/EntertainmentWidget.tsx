import React from 'react';
import { EntertainmentItem } from './EntertainmentItem';
import type { EntertainmentWidgetProps } from '../../types/index';


/**
 * Компонент развлекательного виджета (афиша)
 * Отображает список текущих событий или фильмов
 */
export const EntertainmentWidget: React.FC<EntertainmentWidgetProps> = ({ 
  title,
  items,
  moreLink = '/entertainment',
  moreText = 'все'
}) => {
  return (
    <div className="entertainment-widget">
      <div className="entertainment-header">
        <h3>{title}</h3>
        <a href={moreLink} className="entertainment-more">{moreText}</a> {/* Ссылка "все" */}
      </div>
      <div className="entertainment-items">
        {items.map((item, index) => (
          <EntertainmentItem
            key={index}
            title={item.title}
            subtitle={item.subtitle}
            url={item.url}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
};
