import React, { useContext, useEffect } from 'react';
import { AuthContext } from './contexts/AuthContext';
import Login from './components/Login';
import AttendanceSystem from './components/AttendanceSystem';
import { useTranslation } from 'react-i18next';

const App: React.FC = () => {
  const { user, isLoading } = useContext(AuthContext);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.title = t('appTitle');
  }, [i18n, i18n.language, t]);


  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-100">
        <div className="text-xl font-semibold text-slate-700">{t('loadingApp')}</div>
      </div>
    );
  }

  return user ? <AttendanceSystem /> : <Login />;
};

export default App;