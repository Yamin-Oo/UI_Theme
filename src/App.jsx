import { useContext } from 'react';
import { SettingsProvider, SettingsContext } from './SettingsContext';
import SettingsPanel from './SettingsPanel';
import PreviewCard from './PreviewCard';
import './App.css';

function Header() {
  const { language } = useContext(SettingsContext);
  return (
    <header>
      <h1>{language === 'th' ? 'ยินดีต้อนรับ' : 'Welcome'}</h1>
    </header>
  );
}

function AppContent() {
  const { theme } = useContext(SettingsContext);

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main>
        <SettingsPanel />
        <PreviewCard />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}
