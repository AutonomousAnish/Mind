import { Button } from './ui/button';
import { Card } from './ui/card';
import { AlertCircle, ChevronLeft } from 'lucide-react';

interface ConsentScreenProps {
  language: 'en' | 'hi' | 'pa';
  onAgree: () => void;
  onBack: () => void;
}

export function ConsentScreen({ language, onAgree, onBack }: ConsentScreenProps) {
  const translations = {
    en: {
      title: 'Important Information',
      mainMessage: 'This is a screening tool, not a diagnosis',
      description: 'This assessment is designed to help identify potential concerns that may warrant further evaluation by a healthcare professional.',
      points: [
        'This is not a medical diagnosis',
        'Results should be discussed with a doctor',
        'Only a healthcare professional can provide a proper diagnosis',
        'Your responses will be kept private and secure'
      ],
      agree: 'I Understand & Agree',
      back: 'Back'
    },
    hi: {
      title: 'महत्वपूर्ण जानकारी',
      mainMessage: 'यह एक स्क्रीनिंग उपकरण है, निदान नहीं',
      description: 'यह मूल्यांकन संभावित चिंताओं की पहचान करने में मदद करने के लिए डिज़ाइन किया गया है जिनके लिए स्वास्थ्य पेशेवर से और मूल्यांकन की आवश्यकता हो सकती है।',
      points: [
        'यह कोई चिकित्सा निदान नहीं है',
        'परिणामों पर डॉक्टर से चर्चा करनी चाहिए',
        'केवल स्वास्थ्य पेशेवर ही उचित निदान दे सकते हैं',
        'आपकी प्रतिक्रियाएं निजी और सुरक्षित रखी जाएंगी'
      ],
      agree: 'मैं समझता हूं और सहमत हूं',
      back: 'वापस'
    },
    pa: {
      title: 'ਮਹੱਤਵਪੂਰਨ ਜਾਣਕਾਰੀ',
      mainMessage: 'ਇਹ ਇੱਕ ਸਕ੍ਰੀਨਿੰਗ ਸਾਧਨ ਹੈ, ਨਿਦਾਨ ਨਹੀਂ',
      description: 'ਇਹ ਮੁਲਾਂਕਣ ਸੰਭਾਵੀ ਚਿੰਤਾਵਾਂ ਦੀ ਪਛਾਣ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਨ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ ਜਿਨ੍ਹਾਂ ਲਈ ਸਿਹਤ ਪੇਸ਼ੇਵਰ ਤੋਂ ਹੋਰ ਮੁਲਾਂਕਣ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ।',
      points: [
        'ਇਹ ਕੋਈ ਮੈਡੀਕਲ ਨਿਦਾਨ ਨਹੀਂ ਹੈ',
        'ਨਤੀਜਿਆਂ ਬਾਰੇ ਡਾਕਟਰ ਨਾਲ ਚਰਚਾ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ',
        'ਸਿਰਫ ਸਿਹਤ ਪੇਸ਼ੇਵਰ ਹੀ ਸਹੀ ਨਿਦਾਨ ਦੇ ਸਕਦੇ ਹਨ',
        'ਤੁਹਾਡੀਆਂ ਜਵਾਬਾਂ ਨਿੱਜੀ ਅਤੇ ਸੁਰੱਖਿਅਤ ਰੱਖੀਆਂ ਜਾਣਗੀਆਂ'
      ],
      agree: 'ਮੈਂ ਸਮਝਦਾ ਹਾਂ ਅਤੇ ਸਹਿਮਤ ਹਾਂ',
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
      <div className="flex-1 flex flex-col justify-center px-6 lg:px-12 pb-8">
        <div className="w-full max-w-3xl mx-auto space-y-8 lg:space-y-10">
          <div className="text-center">
            <div className="w-20 h-20 lg:w-24 lg:h-24 bg-warning/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10 lg:w-12 lg:h-12 text-warning" />
            </div>
            <h1 className="mb-2">{t.title}</h1>
          </div>

          <Card className="p-8 lg:p-12">
            <div className="text-center mb-8">
              <h2 className="text-warning mb-6 text-xl lg:text-2xl">{t.mainMessage}</h2>
              <p className="text-foreground text-lg max-w-2xl mx-auto">{t.description}</p>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
              {t.points.map((point, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm lg:text-base text-primary">{index + 1}</span>
                  </div>
                  <p className="text-foreground m-0 text-lg">{point}</p>
                </div>
              ))}
            </div>
          </Card>

          <div className="text-center">
            <Button 
              onClick={onAgree}
              className="w-full lg:w-auto lg:px-12 h-14 lg:h-16 bg-primary hover:bg-primary/90 text-white rounded-xl text-lg"
            >
              {t.agree}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}