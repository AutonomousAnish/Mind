import { Button } from './ui/button';
import { Card } from './ui/card';
import { Brain, Heart } from 'lucide-react';

interface WelcomeScreenProps {
  language: 'en' | 'hi' | 'pa';
  onStartTest: () => void;
}

export function WelcomeScreen({ language, onStartTest }: WelcomeScreenProps) {
  const translations = {
    en: {
      welcome: 'Welcome to MindCare',
      tagline: 'Early detection for better care',
      description: 'A simple and friendly tool to help assess cognitive health. This quick screening can provide valuable insights for you and your healthcare provider.',
      startTest: 'Start Test',
      features: [
        'Quick 10-15 minute assessment',
        'Simple and easy to follow',
        'Designed for seniors',
        'Privacy focused'
      ]
    },
    hi: {
      welcome: 'मन देखभाल में आपका स्वागत है',
      tagline: 'बेहतर देखभाल के लिए शीघ्र पहचान',
      description: 'संज्ञानात्मक स्वास्थ्य का आकलन करने के लिए एक सरल और मित्रवत उपकरण। यह त्वरित जांच आपके और आपके स्वास्थ्य प्रदाता के लिए महत्वपूर्ण जानकारी प्रदान कर सकती है।',
      startTest: 'टेस्ट शुरू करें',
      features: [
        '10-15 मिनट की त्वरित जांच',
        'सरल और आसान',
        'वरिष्ठ नागरिकों के लिए डिज़ाइन',
        'गोपनीयता पर ध्यान'
      ]
    },
    pa: {
      welcome: 'ਮਨ ਦੇਖਭਾਲ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ',
      tagline: 'ਬਿਹਤਰ ਦੇਖਭਾਲ ਲਈ ਜਲਦੀ ਖੋਜ',
      description: 'ਬੌਧਿਕ ਸਿਹਤ ਦਾ ਮੁਲਾਂਕਣ ਕਰਨ ਲਈ ਇੱਕ ਸਰਲ ਅਤੇ ਦੋਸਤਾਨਾ ਸਾਧਨ। ਇਹ ਤੇਜ਼ ਸਕ੍ਰੀਨਿੰਗ ਤੁਹਾਡੇ ਅਤੇ ਤੁਹਾਡੇ ਸਿਹਤ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਲਈ ਮਹੱਤਵਪੂਰਨ ਜਾਣਕਾਰੀ ਪ੍ਰਦਾਨ ਕਰ ਸਕਦੀ ਹੈ।',
      startTest: 'ਟੈਸਟ ਸ਼ੁਰੂ ਕਰੋ',
      features: [
        '10-15 ਮਿੰਟ ਦੀ ਤੇਜ਼ ਜਾਂਚ',
        'ਸਰਲ ਅਤੇ ਆਸਾਨ',
        'ਬਜ਼ੁਰਗਾਂ ਲਈ ਤਿਆਰ',
        'ਗੋਪਨੀਯਤਾ ਕੇਂਦਰਿਤ'
      ]
    }
  };

  const t = translations[language];

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-full px-6 lg:px-12 py-8 lg:py-16">
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Logo and Title */}
          <div className="text-center lg:text-left space-y-6 lg:space-y-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="w-24 h-24 lg:w-32 lg:h-32 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                <Brain className="w-14 h-14 lg:w-20 lg:h-20 text-white" />
              </div>
              <div className="lg:mt-2">
                <h1 className="text-primary mb-2 text-3xl lg:text-4xl">{t.welcome}</h1>
                <p className="text-secondary text-center lg:text-left m-0 text-xl lg:text-2xl">{t.tagline}</p>
              </div>
            </div>
            
            <p className="text-center lg:text-left text-foreground text-lg lg:text-xl max-w-lg lg:max-w-none">
              {t.description}
            </p>

            {/* Start Button - Desktop */}
            <div className="hidden lg:block">
              <Button 
                onClick={onStartTest}
                className="h-16 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl text-xl"
              >
                {t.startTest}
              </Button>
            </div>
          </div>

          {/* Features Card */}
          <div className="w-full max-w-md lg:max-w-none mx-auto lg:mx-0">
            <Card className="p-6 lg:p-8">
              <h3 className="mb-6 text-center lg:text-left">Key Features</h3>
              <div className="space-y-4">
                {t.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Heart className="w-4 h-4 lg:w-5 lg:h-5 text-accent-foreground" />
                    </div>
                    <span className="text-foreground text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Start Button - Mobile */}
            <div className="lg:hidden mt-8">
              <Button 
                onClick={onStartTest}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl"
              >
                {t.startTest}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}