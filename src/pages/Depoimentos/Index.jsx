import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Depoimentos() {
  return (
    <main className="min-h-screen bg-gray-950 px-6 py-32 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg"
      >
        <span className="text-5xl">⭐</span>

        <h2 className="text-4xl font-bold text-white mt-6 mb-4">
          Em breve
        </h2>

        <p className="text-gray-400 leading-relaxed mb-8">
          Os depoimentos dos meus alunos estarão aqui em breve. 
          Quer ser um dos primeiros?
        </p>

        <Link
          to="/contato"
          className="bg-green-400 text-black font-bold px-6 py-3 rounded-full hover:bg-green-300 transition-colors duration-200 text-sm"
        >
          Entrar em contato
        </Link>
      </motion.div>
    </main>
  );
}