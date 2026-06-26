import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  nome: z.string().min(2, 'Nome obrigatório'),
  email: z.string().email('Email inválido'),
  telefone: z
    .string()
    .min(11, 'Mínimo 11 dígitos')
    .max(15, 'Máximo 15 dígitos'),
  objetivo: z.string().min(1, 'Selecione um objetivo'),
  mensagem: z.string().min(30, 'Mínimo 30 caracteres')
})

const contatos = [
  {
    icon: '📱',
    label: 'WhatsApp',
    valor: '(81) 99380-3256',
    link: 'https://wa.me/5581993803256'
  },
  {
    icon: '✉️',
    label: 'Email',
    valor: 'guilhermegoulartmagela@gmail.com',
    link: 'mailto:guilhermegoulartmagela@gmail.com'
  },
  {
    icon: '📸',
    label: 'Instagram',
    valor: '@guilherme_goulart.m',
    link: 'https://instagram.com/guilherme_goulart.m'
  }
]

export default function Contato() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm({ resolver: zodResolver(schema) })

  function onSubmit(data) {
    console.log(data)
    reset()
  }

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-32">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Lado esquerdo — info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-green-400 text-sm font-semibold tracking-widest uppercase">
            Fale comigo
          </span>
          <h2 className="text-4xl font-bold text-white mt-3 mb-4">Contato</h2>
          <p className="text-gray-400 leading-relaxed mb-10">
            Pronto para transformar seu corpo e sua saúde? Me manda uma mensagem
            — vamos conversar sobre seus objetivos e montar o plano ideal para
            você.
          </p>

          <div className="flex flex-col gap-6">
            {contatos.map((c) => (
              <a
                key={c.label}
                href={c.link}aaa
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <span className="text-2xl">{c.icon}</span>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {c.label}
                  </p>
                  <p className="text-white text-sm group-hover:text-green-400 transition-colors duration-200">
                    {c.valor}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Lado direito — formulário */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {isSubmitSuccessful ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <span className="text-5xl">✅</span>
              <h3 className="text-white text-2xl font-bold">
                Mensagem enviada!
              </h3>
              <p className="text-gray-400">
                Obrigado! Entrarei em contato em breve.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              {/* Nome */}
              <div>
                <input
                  {...register('nome')}
                  placeholder="Nome completo"
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors duration-200"
                />
                {errors.nome && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.nome.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  {...register('email')}
                  placeholder="Email"
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors duration-200"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Telefone */}
              <div>
                <input
                  {...register('telefone')}
                  placeholder="Telefone (com DDD)"
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors duration-200"
                />
                {errors.telefone && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.telefone.message}
                  </p>
                )}
              </div>

              {/* Objetivo */}
              <div>
                <select
                  {...register('objetivo')}
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-green-400 transition-colors duration-200"
                >
                  <option value="">Selecione seu objetivo</option>
                  <option value="emagrecimento">Emagrecimento</option>
                  <option value="hipertrofia">Hipertrofia</option>
                  <option value="condicionamento">
                    Condicionamento Físico
                  </option>
                  <option value="prevencao">Prevenção de Lesões</option>
                  <option value="avaliacao">Avaliação Física</option>
                </select>
                {errors.objetivo && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.objetivo.message}
                  </p>
                )}
              </div>

              {/* Mensagem */}
              <div>
                <textarea
                  {...register('mensagem')}
                  placeholder="Conte um pouco sobre você e seus objetivos..."
                  rows={4}
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors duration-200 resize-none"
                />
                {errors.mensagem && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.mensagem.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="bg-green-400 text-black font-bold py-3 rounded-full hover:bg-green-300 transition-colors duration-200 text-sm"
              >
                Enviar mensagem
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  )
}
