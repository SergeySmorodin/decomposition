import React from 'react';
import type { MainContentProps } from '../../types/index';


/**
 * Компонент основного контента страницы
 * Собирает вместе левую колонку (новости, поиск, сервисы) и правую колонку (виджеты)
 */
export const MainContent: React.FC<MainContentProps> = ({ 
  leftColumnContent, 
  rightColumnContent 
}) => {
  return (
    <main className="main-content">
      <div className="left-column">{leftColumnContent}</div>
      <div className="right-column">{rightColumnContent}</div>
    </main>
  );
};