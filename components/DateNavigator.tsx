import React from 'react';
import ArrowRightIcon from './icons/ArrowRightIcon';
import ArrowLeftIcon from './icons/ArrowLeftIcon';
import { isToday } from '../utils/dateUtils';
import { useTranslation } from 'react-i18next';

interface DateNavigatorProps {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
}

const DateNavigator: React.FC<DateNavigatorProps> = ({ selectedDate, setSelectedDate }) => {
  const { t, i18n } = useTranslation();
  
  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };
  
  const isDateToday = isToday(selectedDate);

  const locale = i18n.language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(selectedDate);

  return (
    <div>
      <div className="flex items-center gap-4">
        <div>
           <h2 className="text-xl font-bold text-slate-700">{t('attendanceLogFor')}</h2>
           <p className="text-sm text-slate-500 mt-1">{formattedDate}</p>
        </div>
        <div className="flex items-center gap-2">
            <button
                onClick={() => changeDate(-1)}
                className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 transition text-slate-600"
                aria-label={t('previousDay')}
            >
                <ArrowRightIcon />
            </button>
            <button
                onClick={() => changeDate(1)}
                disabled={isDateToday}
                className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 transition text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={t('nextDay')}
            >
                <ArrowLeftIcon />
            </button>
             {!isDateToday && (
                 <button 
                    onClick={goToToday}
                    className="text-sm px-3 py-2 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition font-semibold"
                >
                    {t('today')}
                </button>
             )}
        </div>
      </div>
    </div>
  );
};

export default DateNavigator;