import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { label: 'Início', path: '/' },
  { label: 'Sobre Mim', path: '/sobre' },
  { label: 'Serviços', path: '/servicos' },
  { label: 'Benefícios', path: '/beneficios' },
  { label: 'Depoimentos', path: '/depoimentos' },
  { label: 'Contato', path: '/contato' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-white font-bold text-xl tracking-wide">
          Guilherme <span className="text-green-400">Magela</span>
        </Link>

        {/* Links - desktop */}
        <ul className="hidden md:flex gap-8">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="text-white text-sm hover:text-green-400 transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botão CTA - desktop */}
        <Link
          to="/contato"
          className="hidden md:block bg-green-400 text-black font-semibold text-sm px-5 py-2 rounded-full hover:bg-green-300 transition-colors duration-200"
        >
          Quero começar
        </Link>

        {/* Hamburguer - mobile */}
        <button
          className="md:hidden text-white flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="md:hidden bg-black px-6 pb-6 pt-2 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-white text-sm hover:text-green-400 transition-colors duration-200"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contato"
            className="bg-green-400 text-black font-semibold text-sm px-5 py-2 rounded-full text-center hover:bg-green-300 transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Quero começar
          </Link>
        </div>
      )}
    </nav>
  )
}
