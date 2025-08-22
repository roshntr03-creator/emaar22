
import React from 'react';

interface DashboardCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: 'sky' | 'emerald' | 'red' | 'amber';
}

const colorClasses = {
    sky: 'bg-sky-100',
    emerald: 'bg-emerald-100',
    red: 'bg-red-100',
    amber: 'bg-amber-100',
};

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between transition-transform transform hover:-translate-y-1">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
      </div>
      <div className={`p-4 rounded-full ${colorClasses[color]}`}>
        {icon}
      </div>
    </div>
  );
};

export default DashboardCard;
