import React from 'react';
import type { CurrencyRatesProps } from '../../types/index';


/**
 * Компонент блока курсов валют
 * Отображает текущие курсы основных валют
 * Каждая валюта использует компонент CurrencyRate
 */
export const CurrencyRates: React.FC<CurrencyRatesProps> = ({ 
  rates = [] 
}) => {
  return (
    <div className="currency-rates">
      {rates.map(rate => (
        <div key={rate.code} className="currency-rate">
          <span className="currency-code">{rate.code}</span>
          <span className="currency-value">{rate.value}</span>
          <span className={`currency-change ${rate.change >= 0 ? 'positive' : 'negative'}`}>
            {rate.change > 0 ? '+' : ''}{rate.change}
          </span>
        </div>
      ))}
    </div>
  );
};
