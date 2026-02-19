import React from 'react';
import type { NewsSectionProps } from '../../types/index';


/**
 * Компонент секции главных новостей
 * Отображает заголовок "Сейчас в СМИ" и список основных новостей
 * Использует компонент NewsItem для каждого элемента списка
 */
export const NewsSection: React.FC<NewsSectionProps> = ({ 
    title = 'Сейчас в СМИ',
    news,
    linkText = 'В Германии',
    linkText2 = 'Рекомендуем',
    currentDate
}) => {
    const formattedDate = currentDate || (() => {
        const now = new Date();
        const day = now.toLocaleString('ru-RU', { day: 'numeric' });
        const month = now.toLocaleString('ru-RU', { month: 'long' });
        const weekday = now.toLocaleString('ru-RU', { weekday: 'long' });
        const time = now.toLocaleString('ru-RU', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        return `${day} ${month} ${weekday} ${time}`;
    })();

    return (
        <section className="news-section">
            <div className="news-header">
                <h2>{title}</h2>
                <span className="news-header-links">
                    {linkText} {linkText2}
                </span>
                <span className="news-header-date">{formattedDate}</span>
            </div>

            <div className="news-list">
                {news.map(item => (
                    <div key={item.id} className="news-item">
                        <span>{item.icon}</span>
                        <a href={item.url}>{item.title}</a>
                        {item.source && <span className="news-source">{item.source}</span>}
                        {item.time && <span className="news-time">{item.time}</span>}
                    </div>
                ))}
            </div>
        </section>
    );
};
