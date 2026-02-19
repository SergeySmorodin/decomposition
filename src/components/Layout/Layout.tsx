import React from 'react';
import type { LayoutProps } from '../../types/index';


/**
 * Компонент основной структуры страницы
 * Отвечает за общую компоновку: шапку, основной контент с двумя колонками и футер
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return <div className="layout">{children}</div>;
};
  