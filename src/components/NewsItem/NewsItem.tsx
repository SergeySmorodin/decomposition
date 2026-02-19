import React from 'react';
import type { NewsItemType } from '../../types/index';


/**
 * Компонент отдельной новости в списке
 * Отображает иконку, текст новости со ссылкой и дополнительную информацию (например, источник и время)
 */
export const NewsItem: React.FC<NewsItemType> = ({ 
  icon, 
  title, 
  url, 
  source, 
  time,
  isFeatured = false 
}) => {
  return (
    <article className={`news-item ${isFeatured ? 'featured' : ''}`}>
      {icon && <div className="news-icon">{icon}</div>}
      <div className="news-content">
        <a href={url} className="news-title">{title}</a>
        {(source || time) && (
          <div className="news-meta">
            {source && <span className="news-source">{source}</span>}
            {time && <span className="news-time">{time}</span>}
          </div>
        )}
      </div>
    </article>
  );
};
