import { Brain, Globe, Check } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface HeaderProps {
  language: 'en' | 'hi' | 'pa';
  onLanguageChange: (language: 'en' | 'hi' | 'pa') => void;
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const translations = {
    en: {
      appName: 'MindCare',
      tagline: 'Early detection for better care'
    },
    hi: {
      appName: 'मन देखभाल',
      tagline: 'बेहतर देखभाल के लिए शीघ्र पहचान'
    },
    pa: {
      appName: 'ਮਨ ਦੇਖਭਾਲ',
      tagline: 'ਬਿਹਤਰ ਦੇਖਭਾਲ ਲਈ ਜਲਦੀ ਖੋਜ'
    }
  };

  const languageOptions = [
    { code: 'en' as const, label: 'English', nativeLabel: 'English' },
    { code: 'hi' as const, label: 'Hindi', nativeLabel: 'हिंदी' },
    { code: 'pa' as const, label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ' }
  ];

  const t = translations[language];
  const currentLanguage = languageOptions.find(lang => lang.code === language);

  return (
    <header className="bg-white border-b border-border px-4 lg:px-8 py-4 safe-top">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 lg:w-14 lg:h-14 bg-primary rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
          </div>
          <div>
            <h1 className="text-primary m-0">{t.appName}</h1>
            <p className="text-xs lg:text-sm text-muted-foreground m-0 hidden sm:block">
              {t.tagline}
            </p>
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 h-10 lg:h-12 px-3 lg:px-4 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Globe className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="text-sm lg:text-base">{currentLanguage?.nativeLabel}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {languageOptions.map((lang) => (
              <DropdownMenuItem
                key={lang.code}
                onClick={() => onLanguageChange(lang.code)}
                className="flex items-center justify-between cursor-pointer h-12 text-base lg:text-lg"
              >
                <span>{lang.nativeLabel}</span>
                {language === lang.code && (
                  <Check className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}