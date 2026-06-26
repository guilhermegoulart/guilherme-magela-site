import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950 px-6">
      <div className="text-center max-w-3xl">
        {/* Tag acima do título */}
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Personal Trainer • Consultoria Online
        </motion.span>

        {/* Título principal */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
        >
          Guilherme <span className="text-green-400">Magela</span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed"
        >
          Treino individualizado, acompanhamento contínuo e resultados reais —
          no seu ritmo.
        </motion.p>

        {/* Botões */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/contato"
            className="bg-green-400 text-black font-bold px-6 py-3 rounded-full hover:bg-green-300 transition-colors duration-200 text-sm"
          >
            Quero começar
          </Link>
          <Link
            to="/servicos"
            className="border border-green-400 text-green-400 font-bold px-6 py-3 rounded-full hover:bg-green-400 hover:text-black transition-colors duration-200 text-sm"
          >
            Ver serviços
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
