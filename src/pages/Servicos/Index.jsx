import { motion } from 'framer-motion'

const servicos = [
  {
    icon: '🎯',
    titulo: 'Consultoria Online',
    descricao:
      'Acompanhamento completo à distância, com treinos adaptados à sua rotina e objetivos.'
  },
  {
    icon: '💪',
    titulo: 'Treino para Hipertrofia',
    descricao:
      'Programação científica focada em ganho de massa muscular de forma segura e eficiente.'
  },
  {
    icon: '🔥',
    titulo: 'Emagrecimento',
    descricao:
      'Estratégias personalizadas para perda de gordura mantendo a massa muscular.'
  },
  {
    icon: '⚡',
    titulo: 'Condicionamento Físico',
    descricao:
      'Melhore sua resistência, disposição e desempenho no dia a dia ou nos esportes.'
  },
  {
    icon: '📋',
    titulo: 'Avaliação Física',
    descricao:
      'Análise completa do seu físico para montar o treino ideal para você.'
  },
  {
    icon: '💬',
    titulo: 'Suporte via WhatsApp',
    descricao:
      'Tire dúvidas, ajuste treinos e mantenha o foco com suporte direto pelo WhatsApp.'
  }
]

export default function Servicos() {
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
            O que eu ofereço
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Serviços</h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Cada serviço é pensado para entregar o máximo resultado com o mínimo
            de complicação.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicos.map((servico, index) => (
            <motion.div
              key={servico.titulo}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-green-400 transition-colors duration-300"
            >
              <span className="text-4xl">{servico.icon}</span>
              <h3 className="text-white font-bold text-lg mt-4 mb-2">
                {servico.titulo}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {servico.descricao}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
