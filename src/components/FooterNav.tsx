import { Home, TestTube, FileText, Settings } from 'lucide-react';
import { Button } from './ui/button';

interface FooterNavProps {
  language: 'en' | 'hi' | 'pa';
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function FooterNav({ language, activeTab, onTabChange }: FooterNavProps) {
  const translations = {
    en: {
      home: 'Home',
      tests: 'Tests',
      reports: 'Reports',
      settings: 'Settings'
    },
    hi: {
      home: 'होम',
      tests: 'टेस्ट',
      reports: 'रिपोर्ट',
      settings: 'सेटिंग्स'
    },
    pa: {
      home: 'ਹੋਮ',
      tests: 'ਟੈਸਟ',
      reports: 'ਰਿਪੋਰਟਾਂ',
      settings: 'ਸੈਟਿੰਗਾਂ'
    }
  };

  const t = translations[language];

  const tabs = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'tests', label: t.tests, icon: TestTube },
    { id: 'reports', label: t.reports, icon: FileText },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <footer className="bg-white border-t border-border px-4 lg:px-8 py-3 lg:py-4 safe-bottom">
      <div className="flex items-center justify-center lg:justify-around max-w-4xl mx-auto">
        <div className="flex items-center justify-around w-full max-w-md lg:max-w-2xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col lg:flex-row items-center gap-1 lg:gap-2 h-auto py-3 px-4 lg:px-6 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
                <span className="text-xs lg:text-sm leading-none">{tab.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </footer>
  );
}