import React, { type SyntheticEvent } from 'react';


interface SearchBarProps {
  searchExamples?: Array<{ text: string; url: string }>;
  onSearch?: (query: string) => void;
}

/**
 * Компонент поисковой строки
 * Содержит поле ввода, кнопку поиска и примеры поисковых запросов
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  searchExamples = [],
  onSearch 
}) => {
  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    onSearch?.(query);
  };

  return (
    <div className="search-wrapper">
      <div className="search-logo">Яндекс</div>
      <div className="search-bar">
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="search"
            className="search-input"
          />
          <button type="submit">Найти</button>
        </form>
        <div className="search-examples">
          <span className="search-examples-text">Найдётся всё. Например, </span>
          {searchExamples.map((example, index) => (
            <a key={index} href={example.url} className="search-example">
              {example.text}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
