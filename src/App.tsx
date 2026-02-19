import { useEffect, useState } from 'react'
import type { MockData } from './types/index';
import './App.css'

import { Layout } from './components/Layout/Layout'
import { Header } from './components/Header/Header'
import { MainContent } from './components/MainContent/MainContent'
import { NewsSection } from './components/NewsSection/NewsSection'
import { CurrencyRates } from './components/CurrencyRates/CurrencyRates'
import { SearchBar } from './components/SearchBar/SearchBar'
import { ServiceLinks } from './components/ServiceLinks/ServiceLinks'
import { AdBanner } from './components/AdBanner/AdBanner'
import { WeatherWidget } from './components/Widgets/WeatherWidget'
import { TrafficWidget } from './components/Widgets/TrafficWidget'
import { EntertainmentWidget } from './components/Widgets/EntertainmentWidget'
import { Footer } from './components/Footer/Footer'


function App() {
  const [data, setData] = useState<MockData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/data/mockData.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Ошибка загрузки данных')
        }
        return response.json()
      })
      .then((jsonData: MockData) => {
        setData(jsonData)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div>Загрузка...</div>
  }

  if (error || !data) {
    return <div>Ошибка загрузки данных: {error}</div>
  }

  return (
    <Layout>
      <Header 
        sections={data.sections}
        services={data.headerServices}
      />
      
      <MainContent
        leftColumnContent={
          <>
            <NewsSection news={data.newsData} />
            <CurrencyRates rates={data.currencyData} />
            <ServiceLinks services={data.servicesData} />
            <SearchBar 
              searchExamples={[
                { text: 'фаза луны сегодня', url: '/search/weather' },
              ]}
            />
            
            <AdBanner {...data.adData} />
            <WeatherWidget {...data.weatherData} />
          </>
        }
        rightColumnContent={
          <>
            <TrafficWidget {...data.trafficData} />
            <EntertainmentWidget 
              title="Афиша"
              items={data.afishaData}
              moreLink="/afisha"
              moreText="все события"
            />
          </>
        }
      />
      
      <Footer 
        copyright={data.copyright}
        links={data.footerLinks}
      />
    </Layout>
  )
}

export default App
