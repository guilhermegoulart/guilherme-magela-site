import { motion } from 'framer-motion'

const credentials = [
  'Bacharel em Educação Física – ESEF/UPE',
  'Especialista em Emagrecimento',
  'Especialista em Prevenção de Lesões',
  'Consultoria Online Individualizada',
  'Acompanhamento Contínuo'
]

export default function SobreMim() {
  return (
    <main className="min-h-screen bg-gray-950 px-6 py-32">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Foto placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full aspect-square rounded-2xl bg-gray-800 flex items-center justify-center text-gray-600 text-sm"
        >
          Sua foto aqui
        </motion.div>

        {/* Conteúdo */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="text-green-400 text-sm font-semibold tracking-widest uppercase">
            Sobre Mim
          </span>

          <h2 className="text-4xl font-bold text-white mt-3 mb-6">
            Guilherme <span className="text-green-400">Magela</span>
          </h2>

          <p className="text-gray-400 leading-relaxed mb-6">
            Tenho 25 anos e sou Personal Trainer formado pela{' '}
            <span className="text-white font-medium">
              Escola Superior de Educação Física da UPE
            </span>
            . Minha atuação é focada em duas frentes que mais impactam a
            qualidade de vida das pessoas:{' '}
            <span className="text-green-400 font-medium">emagrecimento</span> e{' '}
            <span className="text-green-400 font-medium">
              prevenção de lesões
            </span>
            .
          </p>

          <p className="text-gray-400 leading-relaxed mb-10">
            Acredito que um bom treino vai além da estética — é sobre construir
            um corpo mais saudável, funcional e livre de dor. Por isso,
            desenvolvo programas 100% individualizados, adaptados à sua rotina,
            seus objetivos e suas limitações.
          </p>

          {/* Credenciais */}
          <ul className="flex flex-col gap-3">
            {credentials.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-gray-300 text-sm"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </main>
  )
}
