import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { Technology } from './sections/Technology'
import { Application } from './sections/Application'
import { Surfaces } from './sections/Surfaces'
import { TechnicalInfo } from './sections/TechnicalInfo'
import { Demos } from './sections/Demos'
import { FinalCta } from './sections/FinalCta'
import { Footer } from './sections/Footer'
import { initAnalytics } from './utils/analytics'

export default function App() {
  useEffect(() => {
    initAnalytics()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Technology />
        <Application />
        <Surfaces />
        <TechnicalInfo />
        <Demos />
        <FinalCta />
      </main>
      <Footer />
    </MotionConfig>
  )
}
