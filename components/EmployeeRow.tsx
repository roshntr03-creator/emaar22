import React from 'react';
import { Employee, AttendanceStatus, AttendanceRecord } from '../types';
import AttendanceStatusBadge from './AttendanceStatusBadge';
import EditIcon from './icons/EditIcon';
import DeleteIcon from './icons/DeleteIcon';
import CheckInIcon from './icons/CheckInIcon';
import CheckOutIcon from './icons/CheckOutIcon';
import { useTranslation } from 'react-i18next';


interface EmployeeRowProps {
  employee: Employee;
  attendanceRecord?: AttendanceRecord;
  onEdit: (employee: Employee) => void;
  onDelete: (employeeId: number) => void;
  onCheckIn: (employeeId: number) => void;
  onCheckOut: (employeeId: number) => void;
  onSetStatus: (employeeId: number, status: AttendanceStatus) => void;
}

const EmployeeRow: React.FC<EmployeeRowProps> = ({ employee, attendanceRecord, onEdit, onDelete, onCheckIn, onCheckOut, onSetStatus }) => {
  const { t } = useTranslation();
  const status = attendanceRecord?.status || AttendanceStatus.ABSENT;
  const checkInTime = attendanceRecord?.checkInTime;
  const checkOutTime = attendanceRecord?.checkOutTime;

  return (
    <tr className="hover:bg-slate-50 transition-colors group">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <img className="h-10 w-10 rounded-full object-cover" src={employee.avatarUrl} alt={employee.name} />
          </div>
          <div className="ms-4">
            <div className="font-semibold text-slate-900">{employee.name}</div>
            <div className="text-slate-500">{employee.email}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-slate-600">
        {employee.department}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <AttendanceStatusBadge status={status} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-slate-600">
        {checkInTime && (
            <div className="text-xs">
                <span className="font-semibold">{t('checkInTimeLabel')}</span> {checkInTime}
            </div>
        )}
        {checkOutTime && (
            <div className="text-xs mt-1">
                <span className="font-semibold">{t('checkOutTimeLabel')}</span> {checkOutTime}
            </div>
        )}
         {!checkInTime && !checkOutTime && <span className="text-slate-400 text-xs">{t('notRecorded')}</span>}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
        <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            
            {status === AttendanceStatus.ABSENT && (
                <button onClick={() => onCheckIn(employee.id)} className="flex items-center gap-1 text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md hover:bg-emerald-200">
                    <CheckInIcon/> {t('checkIn')}
                </button>
            )}

            {status === AttendanceStatus.PRESENT && !checkOutTime && (
                 <button onClick={() => onCheckOut(employee.id)} className="flex items-center gap-1 text-xs px-2 py-1 bg-sky-100 text-sky-700 rounded-md hover:bg-sky-200">
                    <CheckOutIcon /> {t('checkOut')}
                </button>
            )}

            {status !== AttendanceStatus.ON_LEAVE && (
                <button onClick={() => onSetStatus(employee.id, AttendanceStatus.ON_LEAVE)} className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-md hover:bg-amber-200">{t('setLeave')}</button>
            )}

            {status !== AttendanceStatus.ABSENT && (
                 <button onClick={() => onSetStatus(employee.id, AttendanceStatus.ABSENT)} className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200">{t('setAbsent')}</button>
            )}


          <button
            onClick={() => onEdit(employee)}
            className="text-slate-500 hover:text-sky-600 p-2 rounded-full hover:bg-sky-100 transition"
            aria-label={t('edit', { name: employee.name })}
          >
            <EditIcon />
          </button>
          <button
            onClick={() => onDelete(employee.id)}
            className="text-slate-500 hover:text-red-600 p-2 rounded-full hover:bg-red-100 transition"
             aria-label={t('delete', { name: employee.name })}
          >
            <DeleteIcon />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default EmployeeRow;