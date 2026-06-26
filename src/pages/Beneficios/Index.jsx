import { motion } from 'framer-motion'

const beneficios = [
  {
    icon: '🏋️',
    titulo: 'Treino Individual',
    descricao:
      'Programação 100% personalizada para o seu corpo, objetivo e rotina.'
  },
  {
    icon: '📊',
    titulo: 'Planilhas de Treino',
    descricao:
      'Acesso a planilhas detalhadas e organizadas para você treinar com clareza.'
  },
  {
    icon: '📅',
    titulo: 'Feedback Semanal',
    descricao:
      'Toda semana analisamos sua evolução e ajustamos o que for necessário.'
  },
  {
    icon: '🔄',
    titulo: 'Ajustes Mensais',
    descricao:
      'O treino evolui junto com você — sem estagnação, sempre progredindo.'
  },
  {
    icon: '💻',
    titulo: 'Atendimento Online',
    descricao:
      'Treine de qualquer lugar do mundo com acompanhamento profissional.'
  },
  {
    icon: '🛡️',
    titulo: 'Prevenção de Lesões',
    descricao: 'Treino seguro e inteligente para você evoluir sem se machucar.'
  }
]

export default function Beneficios() {
  return (
    <main className="min-h-screen bg-gray-950 px-6 py-32">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-widest uppercase">
            Por que me escolher
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Benefícios</h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Mais do que um treino — uma experiência completa de transformação.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {beneficios.map((beneficio, index) => (
            <motion.div
              key={beneficio.titulo}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex gap-4 items-start hover:border-green-400 transition-colors duration-300"
            >
              <span className="text-3xl shrink-0">{beneficio.icon}</span>
              <div>
                <h3 className="text-white font-bold text-base mb-1">
                  {beneficio.titulo}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {beneficio.descricao}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
