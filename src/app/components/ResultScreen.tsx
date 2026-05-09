import { Trophy, XCircle, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

interface ResultScreenProps {
  isVictory: boolean;
  score: number;
  onPlayAgain: () => void;
}

export default function ResultScreen({ isVictory, score, onPlayAgain }: ResultScreenProps) {
  useEffect(() => {
    if (isVictory) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#3b82f6', '#8b5cf6', '#ec4899'],
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#3b82f6', '#8b5cf6', '#ec4899'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    }
  }, [isVictory]);

  return (
    <div className={`min-h-screen ${
      isVictory
        ? 'bg-gradient-to-b from-green-400 to-emerald-600'
        : 'bg-gradient-to-b from-red-400 to-rose-600'
    } flex items-center justify-center p-4`}>
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
        <div className="flex justify-center mb-6">
          {isVictory ? (
            <Trophy className="w-24 h-24 text-yellow-500 animate-bounce" />
          ) : (
            <XCircle className="w-24 h-24 text-red-500 animate-pulse" />
          )}
        </div>

        <h1 className={`mb-4 ${
          isVictory ? 'text-green-700' : 'text-red-700'
        }`}>
          {isVictory ? '¡Victoria!' : 'Juego Terminado'}
        </h1>

        <p className="text-2xl text-gray-700 mb-8">
          {isVictory
            ? '¡Felicidades! Has completado todos los niveles.'
            : 'No te rindas, ¡inténtalo de nuevo!'}
        </p>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
          <p className="text-gray-600 mb-2 text-lg">Puntuación Final</p>
          <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            {score}
          </p>
          <p className="text-gray-500 mt-2">puntos</p>
        </div>

        {isVictory && (
          <div className="mb-8 p-6 bg-yellow-50 rounded-lg">
            <p className="text-lg font-semibold text-yellow-800">
              ¡Excelente trabajo! 🎉
            </p>
            <p className="text-yellow-700 mt-2">
              Has demostrado un gran conocimiento en programación básica.
            </p>
          </div>
        )}

        <button
          onClick={onPlayAgain}
          className={`${
            isVictory
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-red-600 hover:bg-red-700'
          } text-white font-bold py-4 px-12 rounded-full text-xl transition-all transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto`}
        >
          <RotateCcw className="w-6 h-6" />
          Jugar de Nuevo
        </button>
      </div>
    </div>
  );
}
