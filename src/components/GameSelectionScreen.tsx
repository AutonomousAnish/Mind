import { Button } from './ui/button';
import { Card } from './ui/card';
import { Brain, Eye, Timer, ChevronLeft } from 'lucide-react';

interface GameSelectionScreenProps {
  language: 'en' | 'hi' | 'pa';
  onSelectTest: (testType: 'memory' | 'attention' | 'reaction') => void;
  onBack: () => void;
}

export function GameSelectionScreen({ language, onSelectTest, onBack }: GameSelectionScreenProps) {
  const translations = {
    en: {
      title: 'Choose Assessment',
      subtitle: 'Select a test to begin your cognitive assessment',
      tests: [
        {
          id: 'memory' as const,
          title: 'Memory Test',
          description: 'Remember and recall number sequences',
          duration: '3-4 minutes',
          icon: Brain
        },
        {
          id: 'attention' as const,
          title: 'Attention Test',
          description: 'Focus and concentration assessment',
          duration: '2-3 minutes',
          icon: Eye
        },
        {
          id: 'reaction' as const,
          title: 'Reaction Time',
          description: 'Quick response and processing speed',
          duration: '2-3 minutes',
          icon: Timer
        }
      ],
      back: 'Back'
    },
    hi: {
      title: 'मूल्यांकन चुनें',
      subtitle: 'अपना संज्ञानात्मक मूल्यांकन शुरू करने के लिए एक टेस्ट चुनें',
      tests: [
        {
          id: 'memory' as const,
          title: 'स्मृति परीक्षा',
          description: 'संख्या अनुक्रम याद रखें और वापस बताएं',
          duration: '3-4 मिनट',
          icon: Brain
        },
        {
          id: 'attention' as const,
          title: 'ध्यान परीक्षा',
          description: 'फोकस और एकाग्रता का आकलन',
          duration: '2-3 मिनट',
          icon: Eye
        },
        {
          id: 'reaction' as const,
          title: 'प्रतिक्रिया समय',
          description: 'त्वरित प्रतिक्रिया और प्रसंस्करण गति',
          duration: '2-3 मिनट',
          icon: Timer
        }
      ],
      back: 'वापस'
    },
    pa: {
      title: 'ਮੁਲਾਂਕਣ ਚੁਣੋ',
      subtitle: 'ਆਪਣਾ ਬੌਧਿਕ ਮੁਲਾਂਕਣ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਟੈਸਟ ਚੁਣੋ',
      tests: [
        {
          id: 'memory' as const,
          title: 'ਯਾਦਦਾਸ਼ਤ ਟੈਸਟ',
          description: 'ਨੰਬਰ ਕ੍ਰਮ ਯਾਦ ਰੱਖੋ ਅਤੇ ਵਾਪਸ ਦੱਸੋ',
          duration: '3-4 ਮਿੰਟ',
          icon: Brain
        },
        {
          id: 'attention' as const,
          title: 'ਧਿਆਨ ਟੈਸਟ',
          description: 'ਫੋਕਸ ਅਤੇ ਇਕਾਗਰਤਾ ਦਾ ਮੁਲਾਂਕਣ',
          duration: '2-3 ਮਿੰਟ',
          icon: Eye
        },
        {
          id: 'reaction' as const,
          title: 'ਪ੍ਰਤੀਕ੍ਰਿਆ ਸਮਾਂ',
          description: 'ਤੇਜ਼ ਜਵਾਬ ਅਤੇ ਪ੍ਰੋਸੈਸਿੰਗ ਸਪੀਡ',
          duration: '2-3 ਮਿੰਟ',
          icon: Timer
        }
      ],
      back: 'ਵਾਪਸ'
    }
  };

  const t = translations[language];

  return (
    <div className="flex flex-col min-h-full">
      {/* Back Button */}
      <div className="px-6 py-4">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="flex items-center gap-2 h-10 px-2"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{t.back}</span>
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 lg:px-12 pb-8">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <h1 className="mb-2">{t.title}</h1>
            <p className="text-muted-foreground text-lg">{t.subtitle}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
            {t.tests.map((test) => {
              const Icon = test.icon;
              return (
                <Card 
                  key={test.id}
                  className="p-6 lg:p-8 cursor-pointer hover:bg-accent/50 transition-colors hover:scale-105 duration-200"
                  onClick={() => onSelectTest(test.id)}
                >
                  <div className="flex lg:flex-col items-center lg:items-center gap-4 lg:gap-6 text-center lg:text-center">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 lg:w-12 lg:h-12 text-primary" />
                    </div>
                    <div className="flex-1 lg:flex-none">
                      <h3 className="mb-2 text-lg lg:text-xl">{test.title}</h3>
                      <p className="text-muted-foreground mb-3 m-0 text-sm lg:text-base">{test.description}</p>
                      <div className="flex items-center justify-center lg:justify-center gap-2">
                        <Timer className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{test.duration}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 lg:mt-12 max-w-2xl mx-auto">
            <Card className="p-6 bg-accent/30">
              <p className="text-center text-muted-foreground m-0 text-lg">
                {language === 'en' 
                  ? 'You can take all tests or choose specific ones based on your preference'
                  : language === 'hi'
                  ? 'आप सभी टेस्ट ले सकते हैं या अपनी पसंद के आधार पर विशिष्ट टेस्ट चुन सकते हैं'
                  : 'ਤੁਸੀਂ ਸਾਰੇ ਟੈਸਟ ਲੈ ਸਕਦੇ ਹੋ ਜਾਂ ਆਪਣੀ ਪਸੰਦ ਦੇ ਆਧਾਰ ਤੇ ਖਾਸ ਟੈਸਟ ਚੁਣ ਸਕਦੇ ਹੋ'
                }
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}