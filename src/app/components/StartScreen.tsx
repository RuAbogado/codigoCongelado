import { Snowflake } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
        <div className="flex justify-center mb-6">
          <Snowflake className="w-20 h-20 text-blue-500 animate-pulse" />
        </div>

        <h1 className="mb-6 text-blue-700">Código Congelado</h1>

        <div className="mb-8 space-y-4">
          <p className="text-lg text-gray-700">
            ¡Bienvenido al desafío de programación!
          </p>
          <p className="text-gray-600">
            Responde preguntas sobre variables, condicionales, ciclos y funciones para avanzar de nivel.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 mb-8 space-y-3 text-left">
          <h3 className="text-lg font-semibold text-blue-700 mb-3">Reglas del juego:</h3>
          <div className="space-y-2 text-gray-700">
            <p>❤️ Comienzas con 3 vidas</p>
            <p>✅ Cada respuesta correcta suma 10 puntos</p>
            <p>❌ Cada respuesta incorrecta resta 1 vida</p>
            <p>🎯 Si pierdes todas las vidas, el juego termina</p>
          </div>
        </div>

        <button
          onClick={onStart}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-full text-xl transition-all transform hover:scale-105 shadow-lg"
        >
          Iniciar Juego
        </button>
      </div>
    </div>
  );
}
