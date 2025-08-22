import React from 'react';
import { User } from '../types';
import LogoutIcon from './icons/LogoutIcon';
import { useTranslation, Trans } from 'react-i18next';

interface HeaderProps {
    user: User | null;
    onLogout: () => void;
    onOpenSettings: () => void;
}

const CalendarIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const LanguageIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.06 7.16l-2.12 2.12a2.5 2.5 0 003.54 3.54l2.12-2.12M13.84 12.84L12 11m1-4.88V5.12a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2h2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21l-2-10-2 10m4.5-5h-5" />
    </svg>
);

const SettingsIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ user, onLogout, onOpenSettings }) => {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  return (
    <header className="bg-gradient-to-r from-sky-600 to-cyan-500 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-white/20 p-2 rounded-lg">
                <CalendarIcon />
            </div>
            <div className="ms-4">
              <h1 className="text-2xl font-bold text-white">{t('appTitle')}</h1>
            </div>
          </div>
          {user && (
            <div className="flex items-center gap-2 md:gap-4">
                <div className="text-white hidden sm:block">
                  <Trans
                    i18nKey="welcome"
                    values={{ name: user.name }}
                    components={{ 1: <span className="font-bold" /> }}
                  />
                </div>
                <button
                    onClick={handleLanguageChange}
                    className="flex items-center gap-2 text-white bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition"
                    aria-label={t('language')}
                >
                    <LanguageIcon />
                    <span className="hidden md:block font-semibold">{i18n.language === 'ar' ? t('switchToEn') : t('switchToAr')}</span>
                </button>
                 <button
                    onClick={onOpenSettings}
                    className="flex items-center gap-2 text-white bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition"
                    aria-label={t('settings')}
                >
                    <SettingsIcon />
                </button>
                <button
                    onClick={onLogout}
                    className="flex items-center gap-2 text-white bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition"
                    aria-label={t('logout')}
                >
                    <LogoutIcon />
                    <span className="hidden md:block">{t('logoutMobile')}</span>
                </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;