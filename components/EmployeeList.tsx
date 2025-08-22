import React from 'react';
import { Employee, AttendanceStatus, AttendanceLog, AttendanceRecord } from '../types';
import EmployeeRow from './EmployeeRow';
import EmployeeListHeader from './EmployeeListHeader';
import { useTranslation } from 'react-i18next';

interface EmployeeListProps {
  employees: Employee[];
  departments: string[];
  onEdit: (employee: Employee) => void;
  onDelete: (employeeId: number) => void;
  onAdd: () => void;
  onImport: (file: File) => void;
  isImporting: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  statusFilter: AttendanceStatus | 'all';
  setStatusFilter: (status: AttendanceStatus | 'all') => void;
  departmentFilter: string;
  setDepartmentFilter: (department: string) => void;
  onAiCommand: (command: string) => void;
  isAiLoading: boolean;
  isAiEnabled: boolean;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  attendanceLog: AttendanceLog;
  onCheckIn: (employeeId: number) => void;
  onCheckOut: (employeeId: number) => void;
  onSetStatus: (employeeId: number, status: AttendanceStatus) => void;
}

const EmployeeList: React.FC<EmployeeListProps> = (props) => {
  const { employees, onEdit, onDelete, attendanceLog, selectedDate } = props;
  const { t } = useTranslation();
  const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
  const todaysLog = attendanceLog[formattedDate] || {};

  return (
    <div className="mt-8 bg-white rounded-xl shadow-md overflow-hidden">
        <EmployeeListHeader {...props} />
        <div className="overflow-x-auto">
            <table className="min-w-full text-sm divide-y divide-slate-200">
                <thead className="bg-slate-50">
                <tr>
                    <th scope="col" className="px-6 py-3 text-start text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t('employee')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-start text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t('department')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-start text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t('status')}
                    </th>
                     <th scope="col" className="px-6 py-3 text-start text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t('checkInTimeTitle')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t('actions')}
                    </th>
                </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                {employees.length > 0 ? (
                    employees.map(employee => {
                        const attendanceRecord: AttendanceRecord | undefined = todaysLog[employee.id];
                        return (
                            <EmployeeRow 
                                key={employee.id} 
                                employee={employee} 
                                attendanceRecord={attendanceRecord}
                                onEdit={onEdit}
                                onDelete={onDelete}
                                onCheckIn={props.onCheckIn}
                                onCheckOut={props.onCheckOut}
                                onSetStatus={props.onSetStatus}
                            />
                        )
                    })
                ) : (
                    <tr>
                        <td colSpan={5} className="text-center py-10 text-slate-500">
                            {t('noResults')}
                        </td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default EmployeeList;