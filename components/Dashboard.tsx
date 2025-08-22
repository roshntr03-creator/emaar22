import React from 'react';
import DashboardCard from './DashboardCard';
import { useTranslation } from 'react-i18next';

interface DashboardProps {
  summary: {
    total: number;
    present: number;
    absent: number;
    onLeave: number;
  };
}

const UsersIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 0112 13a5.975 5.975 0 013-1.002m-3-3.797a4 4 0 11-6.216-3.23" />
    </svg>
);
const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const XCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const ClockIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const Dashboard: React.FC<DashboardProps> = ({ summary }) => {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <DashboardCard 
        title={t('totalEmployees')}
        value={summary.total} 
        icon={<UsersIcon className="h-8 w-8 text-sky-500" />}
        color="sky"
      />
      <DashboardCard 
        title={t('present')}
        value={summary.present} 
        icon={<CheckCircleIcon className="h-8 w-8 text-emerald-500" />}
        color="emerald"
      />
      <DashboardCard 
        title={t('absent')}
        value={summary.absent} 
        icon={<XCircleIcon className="h-8 w-8 text-red-500" />}
        color="red"
      />
      <DashboardCard 
        title={t('onLeave')}
        value={summary.onLeave} 
        icon={<ClockIcon className="h-8 w-8 text-amber-500" />}
        color="amber"
      />
    </div>
  );
};

export default Dashboard;