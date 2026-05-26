import { useAppStore } from '@/store/appStore';
import { WelcomeScreen } from '@/screens/WelcomeScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { LearningScreen } from '@/screens/LearningScreen';
import { HistoryScreen } from '@/screens/HistoryScreen';
import { Header } from '@/components/navigation/Header';
import { BottomNav } from '@/components/navigation/BottomNav';

export default function App() {
  const language = useAppStore((s) => s.language);
  const apiKey = useAppStore((s) => s.apiKey);
  const currentScreen = useAppStore((s) => s.currentScreen);
  const previousScreen = useAppStore((s) => s.previousScreen);
  const currentQuery = useAppStore((s) => s.currentQuery);
  const model = useAppStore((s) => s.model);
  const history = useAppStore((s) => s.history);

  const setLanguage = useAppStore((s) => s.setLanguage);
  const setApiConfig = useAppStore((s) => s.setApiConfig);
  const navigate = useAppStore((s) => s.navigate);
  const startLearning = useAppStore((s) => s.startLearning);
  const addToHistory = useAppStore((s) => s.addToHistory);
  const clearHistory = useAppStore((s) => s.clearHistory);
  const clearCache = useAppStore((s) => s.clearCache);
  const openSettings = useAppStore((s) => s.openSettings);

  if (!language) {
    return (
      <WelcomeScreen
        onSelectLanguage={(code) => {
          setLanguage(code);
          if (!apiKey) openSettings();
          else navigate('home');
        }}
      />
    );
  }

  if (currentScreen === 'welcome' || (!['home', 'settings', 'learning', 'history'].includes(currentScreen))) {
    navigate('home');
    return null;
  }

  if (currentScreen === 'settings') {
    return (
      <SettingsScreen
        initialApiKey={apiKey}
        initialModel={model}
        onSave={(key, mdl) => {
          setApiConfig(key, mdl);
          navigate(previousScreen);
        }}
        onBack={() => navigate(previousScreen)}
        onSkip={() => navigate(previousScreen)}
      />
    );
  }

  const handleSearch = (query: string) => {
    addToHistory(query);
    startLearning(query);
  };

  const handleBottomNav = (id: string) => {
    if (id === 'history') navigate('history');
    else navigate('home');
  };

  const showNav = currentScreen === 'home' || currentScreen === 'history';

  return (
    <>
      {currentScreen === 'home' && (
        <Header
          title="汉字 AI"
          subtitle="Aprende chino con IA"
          onSettings={openSettings}
        />
      )}

      {currentScreen === 'learning' && (
        <Header
          title={currentQuery}
          showBack
          onBack={() => navigate('home')}
        />
      )}

      {currentScreen === 'history' && (
        <Header
          title="Historial"
          showBack={false}
          onSettings={openSettings}
        />
      )}

      {currentScreen === 'home' && (
        <HomeScreen onSearch={handleSearch} />
      )}

      {currentScreen === 'history' && (
        <HistoryScreen
          items={history}
          onSelect={(query) => handleSearch(query)}
          onClear={() => { clearHistory(); clearCache(); }}
        />
      )}

      {currentScreen === 'learning' && (
        <LearningScreen
          query={currentQuery}
          onNewSearch={() => navigate('home')}
        />
      )}

      {showNav && (
        <BottomNav
          active={currentScreen === 'history' ? 'history' : 'learn'}
          onChange={handleBottomNav}
        />
      )}
    </>
  );
}
