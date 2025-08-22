import React, { useRef } from 'react';
import { AttendanceStatus } from '../types';
import PlusIcon from './icons/PlusIcon';
import UploadIcon from './icons/UploadIcon';
import AICommandBar from './AICommandBar';
import DateNavigator from './DateNavigator';
import { useTranslation } from 'react-i18next';

interface EmployeeListHeaderProps {
  onAdd: () => void;
  onImport: (file: File) => void;
  isImporting: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  statusFilter: AttendanceStatus | 'all';
  setStatusFilter: (status: AttendanceStatus | 'all') => void;
  departmentFilter: string;
  setDepartmentFilter: (department: string) => void;
  departments: string[];
  onAiCommand: (command: string) => void;
  isAiLoading: boolean;
  isAiEnabled: boolean;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
}

const EmployeeListHeader: React.FC<EmployeeListHeaderProps> = ({
  onAdd,
  onImport,
  isImporting,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  departmentFilter,
  setDepartmentFilter,
  departments,
  onAiCommand,
  isAiLoading,
  isAiEnabled,
  selectedDate,
  setSelectedDate
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
    }
    event.target.value = '';
  };

  return (
    <div className="p-4 md:p-6 border-b border-slate-200">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <DateNavigator selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
        <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf"
            className="hidden"
          />
          <button
            onClick={handleImportClick}
            disabled={isImporting}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition shadow disabled:bg-slate-400"
          >
            <UploadIcon />
            <span>{isImporting ? t('processing') : t('importFromPDF')}</span>
          </button>
          <button
            onClick={onAdd}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition shadow"
          >
            <PlusIcon />
            <span>{t('addEmployee')}</span>
          </button>
        </div>
      </div>
       <div className="mt-6">
        <AICommandBar onCommand={onAiCommand} isLoading={isAiLoading} isEnabled={isAiEnabled} />
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder={t('searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="sm:col-span-1 w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as AttendanceStatus | 'all')}
          className="sm:col-span-1 w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500"
        >
          <option value="all">{t('allStatuses')}</option>
          <option value={AttendanceStatus.PRESENT}>{t('PRESENT')}</option>
          <option value={AttendanceStatus.ABSENT}>{t('ABSENT')}</option>
          <option value={AttendanceStatus.ON_LEAVE}>{t('ON_LEAVE')}</option>
        </select>
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="sm:col-span-1 w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500"
        >
          <option value="all">{t('allDepartments')}</option>
          {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
        </select>
      </div>
    </div>
  );
};

export default EmployeeListHeader;