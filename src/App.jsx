import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import PrivacyPolicy from './components/PrivacyPolicy'
import Developer from './components/Developer'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      {/* Theme wraps the whole page so every section stays in sync. */}
      <div className="min-h-screen bg-bg-primary">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <PrivacyPolicy />
          <Developer />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
