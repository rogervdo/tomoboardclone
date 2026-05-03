import { Route, Routes } from 'react-router-dom'
import IslandLayout from './layout/IslandLayout'
import AboutPage from './pages/AboutPage'
import GalleryPage from './pages/GalleryPage'
import MyIslandPage from './pages/MyIslandPage'
import PortfolioHomePage from './pages/PortfolioHomePage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IslandLayout />}>
        <Route index element={<PortfolioHomePage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="my-island" element={<MyIslandPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}
