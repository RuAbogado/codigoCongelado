import { Heart, Trophy } from 'lucide-react';
import { useState } from 'react';

export interface Question {
  id: number;
  level: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

interface QuestionScreenProps {
  question: Question;
  currentLevel: number;
  totalQuestions: number;
  lives: number;
  score: number;
  onAnswer: (isCorrect: boolean) => void;
}

export default function QuestionScreen({
  question,
  currentLevel,
  totalQuestions,
  lives,
  score,
  onAnswer,
}: QuestionScreenProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleOptionClick = (index: number) => {
    if (showFeedback) return;

    setSelectedOption(index);
    setShowFeedback(true);

    const isCorrect = index === question.correctAnswer;

    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedOption(null);
      setShowFeedback(false);
    }, 1500);
  };

  const getOptionColor = (index: number) => {
    if (!showFeedback) {
      return selectedOption === index
        ? 'bg-blue-100 border-blue-500'
        : 'bg-white border-gray-300 hover:border-blue-400 hover:bg-blue-50';
    }

    if (index === question.correctAnswer) {
      return 'bg-green-100 border-green-500';
    }

    if (selectedOption === index && index !== question.correctAnswer) {
      return 'bg-red-100 border-red-500';
    }

    return 'bg-gray-100 border-gray-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-500 to-indigo-700 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-2xl p-6 md:p-10">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="font-bold text-xl text-gray-700">
              Puntos: {score}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-600">Vidas:</span>
            <div className="flex gap-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-6 h-6 ${
                    i < lives ? 'text-red-500 fill-red-500' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              {question.category}
            </span>
            <span className="text-sm font-semibold text-gray-600">
              Nivel {currentLevel} de {totalQuestions}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(currentLevel / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed">
            {question.question}
          </h2>
        </div>

        <div className="space-y-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(index)}
              disabled={showFeedback}
              className={`w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all transform ${
                getOptionColor(index)
              } ${
                !showFeedback ? 'hover:scale-[1.02] active:scale-[0.98]' : ''
              } disabled:cursor-not-allowed`}
            >
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 text-white flex items-center justify-center font-bold">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="font-medium text-gray-800">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {showFeedback && (
          <div className={`mt-6 p-4 rounded-lg text-center font-semibold ${
            selectedOption === question.correctAnswer
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {selectedOption === question.correctAnswer
              ? '¡Correcto! +10 puntos'
              : '¡Incorrecto! -1 vida'}
          </div>
        )}
      </div>
    </div>
  );
}
