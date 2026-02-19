export interface LayoutProps {
  children: React.ReactNode;
}

export interface MainContentProps {
  leftColumnContent: React.ReactNode;
  rightColumnContent: React.ReactNode;
}

// Типы для новостей
export interface NewsItemType {
  id: number;
  icon: string;
  title: string;
  url: string;
  source?: string;
  time?: string;
  isFeatured?: boolean;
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

// Типы для валют
export interface CurrencyRateType {
  code: string;
  name: string;
  value: number;
  change: number;
}

export interface CurrencyRatesProps {
  rates?: CurrencyRateType[];
}
  
// Типы для сервисов
export interface ServiceType {
  id: string;
  name: string;
  icon: React.ReactNode;
  url: string;
  isActive?: boolean;
}

export interface ServiceLinksProps {
  services?: ServiceType[];
  columns?: 3 | 4 | 5;
}

// Типы для рекламного баннера
export interface AdBannerProps {
  imageUrl: string;
  title: string;
  size?: 'small' | 'medium' | 'large';
}

// Типы для погоды
export interface WeatherWidgetProps {
  city?: string;
  temperature: number;
  condition: string;
  icon: React.ReactNode;
  details?: Array<{ label: string; value: string }>;
  forecastUrl?: string;
}

// Типы для трафика
export interface TrafficWidgetProps {
  city?: string;
  score: number;
  description: string;
  mapUrl?: string;
  updateTime?: string;
}
  
// Типы для виджетов
export interface EntertainmentItemType {
  title: string;
  subtitle?: string;
  url: string;
  icon?: React.ReactNode;
}

export interface EntertainmentWidgetProps {
  title: string;
  items: EntertainmentItemType[];
  moreLink?: string;
  moreText?: string;
}

// Подвал
export interface FooterProps {
  copyright?: string;
  links?: Array<{ label: string; url: string }>;
  year?: number;
}


export interface MockData {
  newsData: NewsItemType[];
  currencyData: CurrencyRateType[];
  servicesData: ServiceType[];
  weatherData: WeatherWidgetProps;
  trafficData: TrafficWidgetProps;
  afishaData: EntertainmentItemType[];
  adData: AdBannerProps;
  sections: Array<{ id: string; label: string; url: string }>;
  headerServices: Array<{ id: string; label: string; url: string }>;
  footerLinks: Array<{ label: string; url: string }>;
  copyright: string;
}
