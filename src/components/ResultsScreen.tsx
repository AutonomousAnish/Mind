import { Button } from './ui/button';
import { Card } from './ui/card';
import { AlertTriangle, CheckCircle, AlertCircle, Phone, FileText, Home } from 'lucide-react';

interface ResultsScreenProps {
  language: 'en' | 'hi' | 'pa';
  scores: {
    memory?: number;
    attention?: number;
    reaction?: number;
    speech?: number;
  };
  onGoHome: () => void;
  onViewReports: () => void;
}

export function ResultsScreen({ language, scores, onGoHome, onViewReports }: ResultsScreenProps) {
  const translations = {
    en: {
      title: 'Your Results',
      subtitle: 'Cognitive Screening Summary',
      riskLevels: {
        low: 'Low Risk',
        medium: 'Medium Risk',
        high: 'High Risk'
      },
      riskDescriptions: {
        low: 'Your responses suggest normal cognitive function. Continue healthy lifestyle habits.',
        medium: 'Some areas may benefit from monitoring. Consider discussing with your healthcare provider.',
        high: 'Your responses suggest further evaluation may be beneficial. Please consult with a healthcare professional.'
      },
      testScores: 'Test Scores',
      tests: {
        memory: 'Memory Test',
        attention: 'Attention Test',
        reaction: 'Reaction Time',
        speech: 'Speech Assessment'
      },
      referDoctor: 'Consult Healthcare Provider',
      viewReports: 'View Detailed Report',
      goHome: 'Back to Home',
      disclaimer: 'This is a screening tool, not a medical diagnosis. Please consult with a healthcare professional for proper evaluation.',
      totalScore: 'Overall Score'
    },
    hi: {
      title: 'आपके परिणाम',
      subtitle: 'संज्ञानात्मक स्क्रीनिंग सारांश',
      riskLevels: {
        low: 'कम जोखिम',
        medium: 'मध्यम जोखिम',
        high: 'उच्च जोखिम'
      },
      riskDescriptions: {
        low: 'आपकी प्रतिक्रियाएं सामान्य संज्ञानात्मक कार्यप्रणाली का सुझाव देती हैं। स्वस्थ जीवनशैली की आदतें जारी रखें।',
        medium: 'कुछ क्षेत्रों की निगरानी से लाभ हो सकता है। अपने स्वास्थ्य प्रदाता से चर्चा करने पर विचार करें।',
        high: 'आपकी प्रतिक्रियाएं आगे के मूल्यांकन की आवश्यकता का सुझाव देती हैं। कृपया स्वास्थ्य पेशेवर से सलाह लें।'
      },
      testScores: 'टेस्ट स्कोर',
      tests: {
        memory: 'स्मृति परीक्षा',
        attention: 'ध्यान परीक्षा',
        reaction: 'प्रतिक्रिया समय',
        speech: 'वाणी मूल्यांकन'
      },
      referDoctor: 'स्वास्थ्य प्रदाता से सलाह लें',
      viewReports: 'विस्तृत रिपोर्ट देखें',
      goHome: 'होम पर वापस जाएं',
      disclaimer: 'यह एक स्क्रीनिंग उपकरण है, चिकित्सा निदान नहीं। उचित मूल्यांकन के लिए कृपया स्वास्थ्य पेशेवर से सलाह लें।',
      totalScore: 'कुल स्कोर'
    },
    pa: {
      title: 'ਤੁਹਾਡੇ ਨਤੀਜੇ',
      subtitle: 'ਬੌਧਿਕ ਸਕ੍ਰੀਨਿੰਗ ਸਾਰ',
      riskLevels: {
        low: 'ਘੱਟ ਜੋਖਮ',
        medium: 'ਮੱਧਮ ਜੋਖਮ',
        high: 'ਉੱਚ ਜੋਖਮ'
      },
      riskDescriptions: {
        low: 'ਤੁਹਾਡੀਆਂ ਜਵਾਬਾਂ ਸਾਧਾਰਣ ਬੌਧਿਕ ਕਾਰਜ ਦਾ ਸੁਝਾਅ ਦਿੰਦੀਆਂ ਹਨ। ਸਿਹਤਮੰਦ ਜੀਵਨਸ਼ੈਲੀ ਦੀਆਂ ਆਦਤਾਂ ਜਾਰੀ ਰੱਖੋ।',
        medium: 'ਕੁਝ ਖੇਤਰਾਂ ਦੀ ਨਿਗਰਾਨੀ ਤੋਂ ਲਾਭ ਹੋ ਸਕਦਾ ਹੈ। ਆਪਣੇ ਸਿਹਤ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨਾਲ ਚਰਚਾ ਕਰਨ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ।',
        high: 'ਤੁਹਾਡੀਆਂ ਜਵਾਬਾਂ ਅੱਗੇ ਦੇ ਮੁਲਾਂਕਣ ਦੀ ਲੋੜ ਦਾ ਸੁਝਾਅ ਦਿੰਦੀਆਂ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਸਿਹਤ ਪੇਸ਼ੇਵਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।'
      },
      testScores: 'ਟੈਸਟ ਸਕੋਰ',
      tests: {
        memory: 'ਯਾਦਦਾਸ਼ਤ ਟੈਸਟ',
        attention: 'ਧਿਆਨ ਟੈਸਟ',
        reaction: 'ਪ੍ਰਤੀਕ੍ਰਿਆ ਸਮਾਂ',
        speech: 'ਬੋਲੀ ਮੁਲਾਂਕਣ'
      },
      referDoctor: 'ਸਿਹਤ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨਾਲ ਸਲਾਹ ਕਰੋ',
      viewReports: 'ਵਿਸਤ੍ਰਿਤ ਰਿਪੋਰਟ ਦੇਖੋ',
      goHome: 'ਹੋਮ ਤੇ ਵਾਪਸ ਜਾਓ',
      disclaimer: 'ਇਹ ਇੱਕ ਸਕ੍ਰੀਨਿੰਗ ਸਾਧਨ ਹੈ, ਮੈਡੀਕਲ ਨਿਦਾਨ ਨਹੀਂ। ਸਹੀ ਮੁਲਾਂਕਣ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਸਿਹਤ ਪੇਸ਼ੇਵਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।',
      totalScore: 'ਕੁੱਲ ਸਕੋਰ'
    }
  };

  const t = translations[language];

  // Calculate total score and risk level
  const completedTests = Object.values(scores).filter(score => score !== undefined);
  const totalScore = completedTests.reduce((sum, score) => sum + (score || 0), 0);
  const averageScore = completedTests.length > 0 ? totalScore / completedTests.length : 0;
  
  let riskLevel: 'low' | 'medium' | 'high';
  let riskColor: string;
  let riskIcon: any;

  if (averageScore >= 7) {
    riskLevel = 'low';
    riskColor = 'text-success';
    riskIcon = CheckCircle;
  } else if (averageScore >= 4) {
    riskLevel = 'medium';
    riskColor = 'text-warning';
    riskIcon = AlertCircle;
  } else {
    riskLevel = 'high';
    riskColor = 'text-destructive';
    riskIcon = AlertTriangle;
  }

  const RiskIcon = riskIcon;

  const getScoreColor = (score: number) => {
    if (score >= 7) return 'text-success';
    if (score >= 4) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 7) return 'bg-success/10';
    if (score >= 4) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

  return (
    <div className="flex flex-col min-h-full px-6 lg:px-12 py-8 lg:py-12">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="mb-2">{t.title}</h1>
          <p className="text-muted-foreground text-lg">{t.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Risk Level Card */}
          <div className="lg:col-span-2">
            <Card className="p-8 lg:p-10">
              <div className="text-center space-y-6">
                <div className={`w-20 h-20 lg:w-24 lg:h-24 rounded-full mx-auto flex items-center justify-center ${
                  riskLevel === 'low' ? 'bg-success/10' :
                  riskLevel === 'medium' ? 'bg-warning/10' : 'bg-destructive/10'
                }`}>
                  <RiskIcon className={`w-10 h-10 lg:w-12 lg:h-12 ${riskColor}`} />
                </div>
                
                <div>
                  <h2 className={`mb-4 text-2xl lg:text-3xl ${riskColor}`}>{t.riskLevels[riskLevel]}</h2>
                  <p className="text-foreground text-center text-lg max-w-md mx-auto">{t.riskDescriptions[riskLevel]}</p>
                </div>

                <div className="bg-accent/30 rounded-xl p-6 max-w-sm mx-auto">
                  <p className="text-muted-foreground mb-2 text-lg">{t.totalScore}</p>
                  <div className={`text-4xl lg:text-5xl ${riskColor}`}>{totalScore}</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Test Scores & Actions */}
          <div className="space-y-6">
            {/* Test Scores */}
            {completedTests.length > 0 && (
              <Card className="p-6">
                <h3 className="mb-4 text-lg">{t.testScores}</h3>
                <div className="space-y-4">
                  {Object.entries(scores).map(([testType, score]) => {
                    if (score === undefined) return null;
                    return (
                      <div key={testType} className="flex items-center justify-between">
                        <span className="text-foreground text-sm">{t.tests[testType as keyof typeof t.tests]}</span>
                        <div className={`px-3 py-2 rounded-full ${getScoreBackground(score)}`}>
                          <span className={`text-sm ${getScoreColor(score)}`}>{score}/10</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              {riskLevel !== 'low' && (
                <Button 
                  className="w-full h-12 lg:h-14 bg-primary hover:bg-primary/90 text-white rounded-xl flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm lg:text-base">{t.referDoctor}</span>
                </Button>
              )}
              
              <Button 
                onClick={onViewReports}
                variant="outline"
                className="w-full h-10 lg:h-12 flex items-center justify-center gap-3"
              >
                <FileText className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="text-sm lg:text-base">{t.viewReports}</span>
              </Button>
              
              <Button 
                onClick={onGoHome}
                variant="ghost"
                className="w-full h-10 lg:h-12 flex items-center justify-center gap-3"
              >
                <Home className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="text-sm lg:text-base">{t.goHome}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <Card className="p-6 lg:p-8 bg-muted/30 mt-8 lg:mt-12 max-w-3xl mx-auto">
          <p className="text-sm lg:text-base text-muted-foreground text-center m-0">{t.disclaimer}</p>
        </Card>
      </div>
    </div>
  );
}