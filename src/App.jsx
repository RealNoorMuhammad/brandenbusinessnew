import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BoardPage from '@/pages/BoardPage'
import LegalPage from '@/pages/LegalPage'

const legalSlugs = [
  'privacy',
  'terms',
  'cancellation',
  'cookies',
  'do-not-sell',
]

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BoardPage />} />
        {legalSlugs.map((slug) => (
          <Route key={slug} path={`/${slug}`} element={<LegalPage />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
