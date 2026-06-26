import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Home from '../pages/Home'
import SobreMim from '../pages/SobreMim/Index'
import Servicos from '../pages/Servicos/Index'
import Beneficios from '../pages/Beneficios/Index'
import Depoimentos from '../pages/Depoimentos/Index'
import Contato from '../pages/Contato/Index'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<SobreMim />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/beneficios" element={<Beneficios />} />
        <Route path="/depoimentos" element={<Depoimentos />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </BrowserRouter>
  )
}
