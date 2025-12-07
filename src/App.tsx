import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './layouts/Layout'
import { GeneratePage } from './pages/GeneratePage'
import { GalleryPage } from './pages/GalleryPage'
import { ModelStudioPage } from './pages/ModelStudioPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/generate" replace />} />
          <Route path="generate" element={<GeneratePage />} />
          <Route path="models" element={<ModelStudioPage />} />
          <Route path="library" element={<GalleryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
