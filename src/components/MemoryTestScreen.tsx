import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ChevronLeft, RotateCcw } from 'lucide-react';

interface MemoryTestScreenProps {
  language: 'en' | 'hi' | 'pa';
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function MemoryTestScreen({ language, onComplete, onBack }: MemoryTestScreenProps) {
  const [phase, setPhase] = useState<'instructions' | 'showing' | 'input' | 'complete'>('instructions');
  const [currentSequence, setCurrentSequence] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [showNumber, setShowNumber] = useState<number | null>(null);

  const translations = {
    en: {
      title: 'Memory Test',
      instructions: 'Numbers will appear on screen for a short time. Remember them in order and type them back.',
      ready: 'I\'m Ready',
      watch: 'Watch carefully...',
      recall: 'Enter the numbers in order:',
      clear: 'Clear',
      submit: 'Submit',
      correct: 'Correct!',
      incorrect: 'Not quite right',
      nextLevel: 'Next Level',
      complete: 'Test Complete!',
      yourScore: 'Your Score',
      back: 'Back',
      level: 'Level'
    },
    hi: {
      title: 'स्मृति परीक्षा',
      instructions: 'संख्याएं थोड़े समय के लिए स्क्रीन पर दिखाई जाएंगी। उन्हें क्रम में याद रखें और वापस टाइप करें।',
      ready: 'मैं तैयार हूं',
      watch: 'ध्यान से देखें...',
      recall: 'संख्याओं को क्रम में दर्ज करें:',
      clear: 'साफ़ करें',
      submit: 'जमा करें',
      correct: 'सही!',
      incorrect: 'बिल्कुल सही नहीं',
      nextLevel: 'अगला स्तर',
      complete: 'परीक्षा पूर्ण!',
      yourScore: 'आपका स्कोर',
      back: 'वापस',
      level: 'स्तर'
    },
    pa: {
      title: 'ਯਾਦਦਾਸ਼ਤ ਟੈਸਟ',
      instructions: 'ਨੰਬਰ ਥੋੜ੍ਹੇ ਸਮੇਂ ਲਈ ਸਕ੍ਰੀਨ ਤੇ ਦਿਖਾਈ ਦੇਣਗੇ। ਉਹਨਾਂ ਨੂੰ ਕ੍ਰਮ ਵਿੱਚ ਯਾਦ ਰੱਖੋ ਅਤੇ ਵਾਪਸ ਟਾਈਪ ਕਰੋ।',
      ready: 'ਮੈਂ ਤਿਆਰ ਹਾਂ',
      watch: 'ਧਿਆਨ ਨਾਲ ਦੇਖੋ...',
      recall: 'ਨੰਬਰਾਂ ਨੂੰ ਕ੍ਰਮ ਵਿੱਚ ਦਾਖਲ ਕਰੋ:',
      clear: 'ਸਾਫ਼ ਕਰੋ',
      submit: 'ਜਮ੍ਹਾਂ ਕਰੋ',
      correct: 'ਸਹੀ!',
      incorrect: 'ਬਿਲਕੁਲ ਸਹੀ ਨਹੀਂ',
      nextLevel: 'ਅਗਲਾ ਪੱਧਰ',
      complete: 'ਟੈਸਟ ਪੂਰਾ!',
      yourScore: 'ਤੁਹਾਡਾ ਸਕੋਰ',
      back: 'ਵਾਪਸ',
      level: 'ਪੱਧਰ'
    }
  };

  const t = translations[language];

  const generateSequence = (length: number) => {
    return Array.from({ length }, () => Math.floor(Math.random() * 9) + 1);
  };

  const startLevel = () => {
    const sequence = generateSequence(level + 2);
    setCurrentSequence(sequence);
    setUserInput([]);
    setPhase('showing');
    
    // Show each number with delay
    sequence.forEach((num, index) => {
      setTimeout(() => {
        setShowNumber(num);
        setTimeout(() => {
          if (index === sequence.length - 1) {
            setShowNumber(null);
            setPhase('input');
          } else {
            setShowNumber(null);
          }
        }, 800);
      }, index * 1200);
    });
  };

  const addNumber = (num: number) => {
    if (userInput.length < currentSequence.length) {
      setUserInput([...userInput, num]);
    }
  };

  const clearInput = () => {
    setUserInput([]);
  };

  const submitAnswer = () => {
    const isCorrect = JSON.stringify(userInput) === JSON.stringify(currentSequence);
    if (isCorrect) {
      setScore(score + level);
      if (level < 5) {
        setLevel(level + 1);
        setTimeout(startLevel, 2000);
      } else {
        setPhase('complete');
        setTimeout(() => onComplete(score + level), 2000);
      }
    } else {
      setPhase('complete');
      setTimeout(() => onComplete(score), 2000);
    }
  };

  const isCorrect = phase === 'complete' && JSON.stringify(userInput) === JSON.stringify(currentSequence);

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="flex items-center gap-2 h-10 px-2"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{t.back}</span>
        </Button>
        {phase !== 'instructions' && (
          <div className="text-sm text-muted-foreground">
            {t.level} {level}/5
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-6 lg:px-12 pb-8">
        <div className="w-full max-w-2xl mx-auto">
          <h1 className="text-center mb-8">{t.title}</h1>

          {phase === 'instructions' && (
            <Card className="p-8 lg:p-12 text-center space-y-8">
              <p className="text-foreground text-lg lg:text-xl">{t.instructions}</p>
              <Button 
                onClick={startLevel}
                className="w-full lg:w-auto lg:px-12 h-14 lg:h-16 bg-primary hover:bg-primary/90 text-white rounded-xl text-lg"
              >
                {t.ready}
              </Button>
            </Card>
          )}

          {phase === 'showing' && (
            <div className="text-center space-y-8">
              <p className="text-muted-foreground text-lg lg:text-xl">{t.watch}</p>
              <div className="w-40 h-40 lg:w-48 lg:h-48 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                {showNumber !== null && (
                  <span className="text-6xl lg:text-8xl text-white">{showNumber}</span>
                )}
              </div>
            </div>
          )}

          {phase === 'input' && (
            <div className="space-y-8">
              <div className="text-center">
                <p className="text-muted-foreground mb-6 text-lg">{t.recall}</p>
                <div className="flex justify-center gap-3 mb-8">
                  {Array.from({ length: currentSequence.length }).map((_, index) => (
                    <div 
                      key={index}
                      className="w-14 h-14 lg:w-16 lg:h-16 border-2 border-border rounded-lg flex items-center justify-center"
                    >
                      {userInput[index] && (
                        <span className="text-2xl lg:text-3xl">{userInput[index]}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Numeric Keypad */}
              <div className="max-w-sm mx-auto">
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <Button
                      key={num}
                      onClick={() => addNumber(num)}
                      className="h-16 lg:h-20 text-2xl lg:text-3xl bg-card hover:bg-accent border border-border"
                      variant="ghost"
                      disabled={userInput.length >= currentSequence.length}
                    >
                      {num}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 max-w-md mx-auto">
                <Button
                  onClick={clearInput}
                  variant="outline"
                  className="flex-1 h-14 text-lg"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  {t.clear}
                </Button>
                <Button
                  onClick={submitAnswer}
                  className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white text-lg"
                  disabled={userInput.length !== currentSequence.length}
                >
                  {t.submit}
                </Button>
              </div>
            </div>
          )}

          {phase === 'complete' && (
            <Card className="p-6 text-center space-y-6">
              <h2 className={isCorrect ? 'text-success' : 'text-warning'}>
                {isCorrect ? t.correct : t.incorrect}
              </h2>
              <div className="space-y-2">
                <p className="text-muted-foreground">{t.yourScore}</p>
                <div className="text-3xl text-primary">{score + (isCorrect ? level : 0)}</div>
              </div>
              {level < 5 && isCorrect && (
                <p className="text-muted-foreground">{t.nextLevel}</p>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}