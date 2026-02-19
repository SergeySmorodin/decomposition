// Типы для новостей
export interface NewsItemType {
    id: number;
    icon: string;
    title: string;
    url: string;
    source?: string;
    time?: string;
  }
  
export interface NewsSectionProps {
  title?: string;
  news: Array<NewsItemType>;
  linkText?: string;
  linkText2?: string;
  currentDate?: string;
}

// Типы для заголовка (Header)
export interface HeaderProps {
  activeSection?: string;
  sections?: Array<{ id: string; label: string; url: string }>;
  services?: Array<{ id: string; label: string; url: string }>;
}
