import React from 'react';
import type { AdBannerProps } from '../../types/index';


/**
 * Компонент рекламного баннера
 * Может быть настроен на различные размеры
 */
export const AdBanner: React.FC<AdBannerProps> = ({ 
  imageUrl,
  title,
  size = '' 
}) => {
  return (
    <a className={`ad-banner ad-banner-${size}`}>
      <img src={imageUrl} alt={title} className="ad-banner-image" />
      <div className="ad-content">
      </div>
    </a>
  );
};
