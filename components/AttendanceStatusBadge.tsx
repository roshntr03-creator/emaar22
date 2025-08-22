import React from 'react';
import { AttendanceStatus } from '../types';
import { useTranslation } from 'react-i18next';

interface AttendanceStatusBadgeProps {
  status: AttendanceStatus;
}

const statusStyles: { [key in AttendanceStatus]: string } = {
  [AttendanceStatus.PRESENT]: 'bg-emerald-100 text-emerald-800',
  [AttendanceStatus.ABSENT]: 'bg-red-100 text-red-800',
  [AttendanceStatus.ON_LEAVE]: 'bg-amber-100 text-amber-800',
};

const AttendanceStatusBadge: React.FC<AttendanceStatusBadgeProps> = ({ status }) => {
  const { t } = useTranslation();
  return (
    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${statusStyles[status]}`}>
      {t(status)}
    </span>
  );
};

export default AttendanceStatusBadge;