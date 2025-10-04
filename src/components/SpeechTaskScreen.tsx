import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ChevronLeft, Mic, Square, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SpeechTaskScreenProps {
  language: 'en' | 'hi' | 'pa';
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function SpeechTaskScreen({ language, onComplete, onBack }: SpeechTaskScreenProps) {
  const [phase, setPhase] = useState<'instructions' | 'recording' | 'complete'>('instructions');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>();

  const translations = {
    en: {
      title: 'Speech Assessment',
      instructions: 'Look at this family picture and describe what you see. Speak clearly for 30-60 seconds about the people, activities, and setting.',
      startRecording: 'Start Recording',
      stopRecording: 'Stop Recording',
      recording: 'Recording...',
      complete: 'Complete Task',
      timeLeft: 'seconds',
      back: 'Back',
      prompt: 'Describe what you see in this picture:'
    },
    hi: {
      title: 'वाणी मूल्यांकन',
      instructions: 'इस पारिवारिक तस्वीर को देखें और बताएं कि आप क्या देखते हैं। लोगों, गतिविधियों और परिवेश के बारे में 30-60 सेकंड स्पष्ट रूप से बोलें।',
      startRecording: 'रिकॉर्डिंग शुरू करें',
      stopRecording: 'रिकॉर्डिंग बंद करें',
      recording: 'रिकॉर्डिंग...',
      complete: 'कार्य पूरा करें',
      timeLeft: 'सेकंड',
      back: 'वापस',
      prompt: 'इस तस्वीर में आप क्या देखते हैं बताएं:'
    },
    pa: {
      title: 'ਬੋਲੀ ਮੁਲਾਂਕਣ',
      instructions: 'ਇਸ ਪਰਿਵਾਰਕ ਤਸਵੀਰ ਨੂੰ ਦੇਖੋ ਅਤੇ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕੀ ਦੇਖਦੇ ਹੋ। ਲੋਕਾਂ, ਗਤੀਵਿਧੀਆਂ ਅਤੇ ਸੈਟਿੰਗ ਬਾਰੇ 30-60 ਸਕਿੰਟਾਂ ਲਈ ਸਾਫ਼ ਤੌਰ ਤੇ ਬੋਲੋ।',
      startRecording: 'ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਕਰੋ',
      stopRecording: 'ਰਿਕਾਰਡਿੰਗ ਬੰਦ ਕਰੋ',
      recording: 'ਰਿਕਾਰਡਿੰਗ...',
      complete: 'ਕੰਮ ਪੂਰਾ ਕਰੋ',
      timeLeft: 'ਸਕਿੰਟ',
      back: 'ਵਾਪਸ',
      prompt: 'ਇਸ ਤਸਵੀਰ ਵਿੱਚ ਤੁਸੀਂ ਕੀ ਦੇਖਦੇ ਹੋ ਦੱਸੋ:'
    }
  };

  const t = translations[language];

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRecording]);

  const startRecording = () => {
    setPhase('recording');
    setIsRecording(true);
    setRecordingTime(0);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
  };

  const completeTask = () => {
    setPhase('complete');
    // Mock scoring based on recording time (longer = better engagement)
    const score = Math.min(10, Math.floor(recordingTime / 6));
    setTimeout(() => onComplete(score), 1000);
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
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
          <h1 className="text-center mb-8">{t.title}</h1>

          {phase === 'instructions' && (
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-6">
                <Card className="p-6 lg:p-8">
                  <p className="text-foreground text-center lg:text-left text-lg">{t.instructions}</p>
                </Card>

                <div className="space-y-4">
                  <p className="text-center lg:text-left text-muted-foreground text-lg">{t.prompt}</p>
                </div>

                <Button 
                  onClick={startRecording}
                  className="w-full lg:w-auto lg:px-8 h-14 lg:h-16 bg-primary hover:bg-primary/90 text-white rounded-xl flex items-center justify-center gap-3 text-lg"
                >
                  <Mic className="w-5 h-5" />
                  {t.startRecording}
                </Button>
              </div>

              <div className="rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1722173205783-d602329f0743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwb3J0cmFpdCUyMGhhcHB5JTIwZ3JhbmRwYXJlbnRzJTIwcGFyZW50cyUyMGNoaWxkcmVufGVufDF8fHx8MTc1OTA2NjIwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Family scene for speech assessment"
                  className="w-full h-64 lg:h-96 object-cover"
                />
              </div>
            </div>
          )}

          {phase === 'recording' && (
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1722173205783-d602329f0743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwb3J0cmFpdCUyMGhhcHB5JTIwZ3JhbmRwYXJlbnRzJTIwcGFyZW50cyUyMGNoaWxkcmVufGVufDF8fHx8MTc1OTA2NjIwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Family scene for speech assessment"
                  className="w-full h-64 lg:h-96 object-cover"
                />
              </div>

              <div className="space-y-6">
                <Card className="p-8 text-center">
                  <div className="space-y-6">
                    <div className={`w-20 h-20 lg:w-24 lg:h-24 rounded-full mx-auto flex items-center justify-center ${
                      isRecording ? 'bg-destructive animate-pulse' : 'bg-muted'
                    }`}>
                      {isRecording ? (
                        <Mic className="w-10 h-10 lg:w-12 lg:h-12 text-white" />
                      ) : (
                        <Square className="w-8 h-8 lg:w-10 lg:h-10 text-muted-foreground" />
                      )}
                    </div>
                    
                    <div>
                      <p className="text-muted-foreground mb-4 text-lg">
                        {isRecording ? t.recording : ''}
                      </p>
                      <div className="text-3xl lg:text-4xl text-primary">{recordingTime} {t.timeLeft}</div>
                    </div>
                  </div>
                </Card>

                <div className="space-y-4">
                  {isRecording && (
                    <Button 
                      onClick={stopRecording}
                      className="w-full h-14 lg:h-16 bg-destructive hover:bg-destructive/90 text-white rounded-xl flex items-center justify-center gap-3 text-lg"
                    >
                      <Square className="w-5 h-5" />
                      {t.stopRecording}
                    </Button>
                  )}
                  
                  {hasRecorded && !isRecording && (
                    <Button 
                      onClick={completeTask}
                      className="w-full h-14 lg:h-16 bg-primary hover:bg-primary/90 text-white rounded-xl text-lg"
                    >
                      {t.complete}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}

          {phase === 'complete' && (
            <Card className="p-6 text-center space-y-6">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                <Play className="w-8 h-8 text-success" />
              </div>
              <div>
                <h2 className="text-success mb-2">
                  {language === 'en' 
                    ? 'Assessment Complete!'
                    : language === 'hi'
                    ? 'मूल्यांकन पूर्ण!'
                    : 'ਮੁਲਾਂਕਣ ਪੂਰਾ!'
                  }
                </h2>
                <p className="text-muted-foreground">
                  {language === 'en' 
                    ? 'Thank you for completing the speech assessment.'
                    : language === 'hi'
                    ? 'वाणी मूल्यांकन पूरा करने के लिए धन्यवाद।'
                    : 'ਬੋਲੀ ਮੁਲਾਂਕਣ ਪੂਰਾ ਕਰਨ ਲਈ ਧੰਨਵਾਦ।'
                  }
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}