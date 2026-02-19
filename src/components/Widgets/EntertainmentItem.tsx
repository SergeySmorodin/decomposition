import React from 'react';
import type { EntertainmentItemType } from '../../types/index';


/**
 * Компонент элемента развлекательного виджета
 * Отображает название, дополнительную информацию и ссылку
 */
export const EntertainmentItem: React.FC<EntertainmentItemType> = ({ 
  title, 
  subtitle, 
  url, 
  icon 
}) => {
  return (
    <div className="entertainment-item">
      {icon && <span className="item-icon">{icon}</span>}
      <a href={url} className="item-title">{title}</a>
      {subtitle && <span className="item-subtitle">{subtitle}</span>}
    </div>
  );
};
