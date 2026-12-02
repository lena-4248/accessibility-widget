import {AccessibilityProvider} from './context/AccessibilityContext'
import {AccessibilityWidget} from './components/AccessibilityWidget'
import {BackToTop} from './components/BackToTop'
import {DemoPage} from './components/DemoPage'
import './styles/accessibility.css'

export default function App() {
  return (
    <AccessibilityProvider>
      <main className="mx-auto max-w-2xl p-6">
        <DemoPage />
      </main>
      <AccessibilityWidget />
      <BackToTop />
    </AccessibilityProvider>
  )
}