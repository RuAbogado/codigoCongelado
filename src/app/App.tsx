import { useState } from 'react';
import StartScreen from './components/StartScreen';
import QuestionScreen from './components/QuestionScreen';
import ResultScreen from './components/ResultScreen';
import { questions } from './data/questions';

type GameState = 'start' | 'playing' | 'result';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [isVictory, setIsVictory] = useState(false);

  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setLives(3);
    setScore(0);
    setIsVictory(false);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 10);

      if (currentQuestionIndex + 1 >= questions.length) {
        setIsVictory(true);
        setGameState('result');
      } else {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }
    } else {
      const newLives = lives - 1;
      setLives(newLives);

      if (newLives <= 0) {
        setIsVictory(false);
        setGameState('result');
      } else {
        if (currentQuestionIndex + 1 < questions.length) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
          setIsVictory(false);
          setGameState('result');
        }
      }
    }
  };

  const handlePlayAgain = () => {
    setGameState('start');
  };

  return (
    <div className="size-full">
      {gameState === 'start' && <StartScreen onStart={handleStart} />}

      {gameState === 'playing' && (
        <QuestionScreen
          question={questions[currentQuestionIndex]}
          currentLevel={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          lives={lives}
          score={score}
          onAnswer={handleAnswer}
        />
      )}

      {gameState === 'result' && (
        <ResultScreen
          isVictory={isVictory}
          score={score}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  );
}