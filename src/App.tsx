import { useState } from 'react';
import { Header } from './components/Header';
import { FooterNav } from './components/FooterNav';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ConsentScreen } from './components/ConsentScreen';
import { GameSelectionScreen } from './components/GameSelectionScreen';
import { MemoryTestScreen } from './components/MemoryTestScreen';
import { SpeechTaskScreen } from './components/SpeechTaskScreen';
import { ResultsScreen } from './components/ResultsScreen';

type Screen = 'welcome' | 'consent' | 'gameSelection' | 'memoryTest' | 'speechTest' | 'results';
type Language = 'en' | 'hi' | 'pa';

interface TestScores {
  memory?: number;
  attention?: number;
  reaction?: number;
  speech?: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState('home');
  const [testScores, setTestScores] = useState<TestScores>({});

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  const handleStartTest = () => {
    setCurrentScreen('consent');
  };

  const handleConsent = () => {
    setCurrentScreen('gameSelection');
  };

  const handleSelectTest = (testType: 'memory' | 'attention' | 'reaction') => {
    if (testType === 'memory') {
      setCurrentScreen('memoryTest');
    } else {
      // For this demo, we'll show speech test for attention and reaction tests
      setCurrentScreen('speechTest');
    }
  };

  const handleTestComplete = (testType: 'memory' | 'speech', score: number) => {
    setTestScores(prev => ({ ...prev, [testType]: score }));
    setCurrentScreen('results');
  };

  const handleGoHome = () => {
    setCurrentScreen('welcome');
    setActiveTab('home');
    setTestScores({});
  };

  const handleViewReports = () => {
    setActiveTab('reports');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') {
      setCurrentScreen('welcome');
    } else if (tab === 'tests') {
      setCurrentScreen('gameSelection');
    }
  };

  const handleBack = () => {
    switch (currentScreen) {
      case 'consent':
        setCurrentScreen('welcome');
        break;
      case 'gameSelection':
        setCurrentScreen('consent');
        break;
      case 'memoryTest':
      case 'speechTest':
        setCurrentScreen('gameSelection');
        break;
      case 'results':
        setCurrentScreen('welcome');
        break;
      default:
        setCurrentScreen('welcome');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return (
          <WelcomeScreen 
            language={language} 
            onStartTest={handleStartTest} 
          />
        );
      case 'consent':
        return (
          <ConsentScreen 
            language={language} 
            onAgree={handleConsent}
            onBack={handleBack}
          />
        );
      case 'gameSelection':
        return (
          <GameSelectionScreen 
            language={language} 
            onSelectTest={handleSelectTest}
            onBack={handleBack}
          />
        );
      case 'memoryTest':
        return (
          <MemoryTestScreen 
            language={language} 
            onComplete={(score) => handleTestComplete('memory', score)}
            onBack={handleBack}
          />
        );
      case 'speechTest':
        return (
          <SpeechTaskScreen 
            language={language} 
            onComplete={(score) => handleTestComplete('speech', score)}
            onBack={handleBack}
          />
        );
      case 'results':
        return (
          <ResultsScreen 
            language={language}
            scores={testScores}
            onGoHome={handleGoHome}
            onViewReports={handleViewReports}
          />
        );
      default:
        return <WelcomeScreen language={language} onStartTest={handleStartTest} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header 
        language={language} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto">
          {renderScreen()}
        </div>
      </main>
      
      <FooterNav 
        language={language} 
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );
}