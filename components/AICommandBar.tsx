import React, { useState } from 'react';
import SparklesIcon from './icons/SparklesIcon';
import { useTranslation } from 'react-i18next';

interface AICommandBarProps {
  onCommand: (command: string) => void;
  isLoading: boolean;
  isEnabled: boolean;
}

const AICommandBar: React.FC<AICommandBarProps> = ({ onCommand, isLoading, isEnabled }) => {
  const [command, setCommand] = useState('');
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnabled) return;
    onCommand(command);
    setCommand('');
  };
  
  const isDisabled = isLoading || !isEnabled;

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
        <SparklesIcon className={`w-5 h-5 ${isEnabled ? 'text-slate-400' : 'text-slate-300'}`} />
      </div>
      <input
        type="text"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
        disabled={isDisabled}
        placeholder={isEnabled ? t('aiPlaceholder') : t('aiPlaceholderDisabled')}
        className="block w-full p-4 ps-11 text-sm text-slate-900 border border-slate-300 rounded-lg bg-slate-50 focus:ring-sky-500 focus:border-sky-500 disabled:bg-slate-200 disabled:placeholder:text-slate-400"
      />
      <button
        type="submit"
        disabled={isDisabled}
        className="text-white absolute end-2.5 bottom-2.5 bg-sky-600 hover:bg-sky-700 focus:ring-4 focus:outline-none focus:ring-sky-300 font-medium rounded-lg text-sm px-4 py-2 disabled:bg-slate-400"
      >
        {isLoading ? t('aiThinking') : t('aiSubmit')}
      </button>
    </form>
  );
};

export default AICommandBar;