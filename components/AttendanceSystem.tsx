import React, { useState, useMemo, useCallback, useEffect, useContext } from 'react';
import { Employee, AttendanceStatus, AttendanceLog } from '../types';
import Header from './Header';
import Dashboard from './Dashboard';
import EmployeeList from './EmployeeList';
import EmployeeModal from './EmployeeModal';
import { getFormattedDate } from '../utils/dateUtils';
import api from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

// --- Settings Modal Component (Scoped to this file) ---
interface SettingsModalProps {
  onClose: () => void;
  onSave: (apiKey: string) => void;
  currentApiKey: string;
}

const EyeIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeOffIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a10.05 10.05 0 013.132-5.498m5.584-3.046a10.052 10.052 0 014.283 3.046 10.052 10.052 0 013.453 5.498m-1.401-2.998a3 3 0 11-4.242-4.242m-4.242 4.242L3 3m18 18L3 3" />
    </svg>
);

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onSave, currentApiKey }) => {
  const { t } = useTranslation();
  const [apiKey, setApiKey] = useState(currentApiKey);
  const [isKeyVisible, setIsKeyVisible] = useState(false);

  useEffect(() => {
    setApiKey(currentApiKey);
  }, [currentApiKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(apiKey);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white rounded-lg shadow-xl w-full max-w-lg m-4 p-6 relative z-50"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          {t('settingsTitle')}
        </h2>
        <p className="text-sm text-slate-500 mb-6">{t('settingsDescription')}</p>
        <form onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-slate-700">{t('apiKeyLabel')}</label>
            <div className="relative mt-1">
                <input
                    type={isKeyVisible ? 'text' : 'password'}
                    name="apiKey"
                    id="apiKey"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 pe-10"
                    placeholder={t('apiKeyPlaceholder')}
                />
                <button 
                    type="button" 
                    onClick={() => setIsKeyVisible(!isKeyVisible)} 
                    className="absolute inset-y-0 end-0 flex items-center pe-3 text-slate-500 hover:text-slate-700"
                    aria-label={t(isKeyVisible ? 'hideApiKey' : 'showApiKey')}
                >
                    {isKeyVisible ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 transition"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition"
            >
              {t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- Main Attendance System Component ---
declare const pdfjsLib: any;

const AttendanceSystem: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const { t, i18n } = useTranslation();

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [attendanceLog, setAttendanceLog] = useState<AttendanceLog>({});
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<AttendanceStatus | 'all'>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [isImporting, setIsImporting] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [empData, logData, storedApiKey] = await Promise.all([
          api.getEmployees(),
          api.getAttendanceLog(),
          api.getApiKey()
        ]);
        setEmployees(empData);
        setAttendanceLog(logData);
        setApiKey(storedApiKey);
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
        alert(t('fetchDataError'));
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [t]);
  
  const formattedDate = getFormattedDate(selectedDate);
  const todaysLog = attendanceLog[formattedDate] || {};

  const getStatusForEmployee = useCallback((employeeId: number) => {
    return todaysLog[employeeId]?.status || AttendanceStatus.ABSENT;
  }, [todaysLog]);

  const updateAttendance = async (employeeId: number, status: AttendanceStatus, timeField?: 'checkInTime' | 'checkOutTime') => {
    try {
      const updatedLog = await api.updateAttendance(selectedDate, employeeId, status, timeField);
      setAttendanceLog(updatedLog);
    } catch (error) {
      console.error("Failed to update attendance:", error);
      alert(t('updateAttendanceError'));
    }
  };

  const handleCheckIn = (employeeId: number) => {
    updateAttendance(employeeId, AttendanceStatus.PRESENT, 'checkInTime');
  };
  
  const handleCheckOut = (employeeId: number) => {
    updateAttendance(employeeId, AttendanceStatus.PRESENT, 'checkOutTime');
  };

  const handleSetStatus = (employeeId: number, status: AttendanceStatus) => {
    updateAttendance(employeeId, status);
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setIsModalOpen(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsModalOpen(true);
  };
  
  const handleDeleteEmployee = useCallback(async (employeeId: number) => {
    if (window.confirm(t('deleteConfirm'))) {
      try {
        const { updatedEmployees, updatedLog } = await api.deleteEmployee(employeeId);
        setEmployees(updatedEmployees);
        setAttendanceLog(updatedLog);
      } catch(error) {
        console.error("Failed to delete employee:", error);
        alert(t('deleteEmployeeError'));
      }
    }
  }, [t]);

  const handleSaveEmployee = async (employeeData: Omit<Employee, 'id' | 'avatarUrl'> & { id?: number }) => {
    try {
      const updatedEmployees = await api.saveEmployee(employeeData);
      setEmployees(updatedEmployees);
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save employee:", error);
      alert(t('saveEmployeeError'));
    }
  };

  const handlePdfImport = async (file: File) => {
    if (!file || file.type !== 'application/pdf') {
      alert('الرجاء اختيار ملف PDF.');
      return;
    }
    setIsImporting(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      const numPages = pdf.numPages;
      let importedText = '';
      
      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        importedText += textContent.items.map((item: any) => item.str).join(' ');
      }
      
      const updatedEmployees = await api.importEmployeesFromText(importedText);
      const addedCount = updatedEmployees.length - employees.length;
      setEmployees(updatedEmployees);

      if(addedCount > 0) {
        alert(t('pdfImportSuccess', { count: addedCount }));
      } else {
        alert(t('pdfImportNoNew'));
      }

    } catch (error) {
      console.error('Error importing PDF:', error);
      alert(t('pdfImportError'));
    } finally {
      setIsImporting(false);
    }
  };
  
  const handleAiCommand = async (command: string) => {
    if (!command) return;
    setIsAiLoading(true);
    try {
        const result = await api.callAiAssistant(command, selectedDate, employees, getStatusForEmployee, i18n.language);
        console.log("AI Response:", result);
  
        switch (result.action) {
          case 'filter':
            setStatusFilter(result.payload.status || 'all');
            setDepartmentFilter(result.payload.department || 'all');
            setSearchTerm(result.payload.searchTerm || '');
            break;
          case 'search':
            setSearchTerm(result.payload.searchTerm || '');
            break;
          case 'answer':
            alert(`المساعد الذكي: ${result.payload.text}`);
            break;
          case 'error':
             const errorMessage = result.payload.text?.includes("API key")
              ? t('apiKeyMissingError')
              : result.payload.text || t('aiGenericError');
            alert(`المساعد الذكي: ${errorMessage}`);
            break;
          default:
            alert(t('aiUnexpectedResponse'));
        }
    } catch (error) {
        console.error("Error with AI command:", error);
        alert(t('aiGenericError'));
    } finally {
        setIsAiLoading(false);
    }
  };

  const handleSaveApiKey = async (newApiKey: string) => {
    await api.saveApiKey(newApiKey);
    setApiKey(newApiKey);
    alert(t('apiKeySavedSuccess'));
  };

  const attendanceSummary = useMemo(() => {
    if(isLoading) return { total: 0, present: 0, absent: 0, onLeave: 0 };
    const total = employees.length;
    let present = 0;
    let onLeave = 0;
    
    employees.forEach(emp => {
      const status = getStatusForEmployee(emp.id);
      if (status === AttendanceStatus.PRESENT) present++;
      else if (status === AttendanceStatus.ON_LEAVE) onLeave++;
    });

    const absent = total - present - onLeave;
    return { total, present, absent, onLeave };
  }, [employees, getStatusForEmployee, isLoading]);

  const departments = useMemo(() => [...new Set(employees.map(e => e.department))], [employees]);

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const nameMatch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      const status = getStatusForEmployee(emp.id);
      const statusMatch = statusFilter === 'all' || status === statusFilter;
      const departmentMatch = departmentFilter === 'all' || emp.department === departmentFilter;
      return nameMatch && statusMatch && departmentMatch;
    });
  }, [employees, searchTerm, statusFilter, departmentFilter, getStatusForEmployee]);

  if (isLoading) {
    return (
       <div className="flex items-center justify-center min-h-screen bg-slate-100">
        <div className="text-xl font-semibold text-slate-700">{t('loadingData')}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <Header user={user} onLogout={logout} onOpenSettings={() => setIsSettingsModalOpen(true)} />
      <main className="container mx-auto p-4 md:p-8">
        <Dashboard summary={attendanceSummary} />
        <EmployeeList 
          employees={filteredEmployees} 
          departments={departments}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
          onAdd={handleAddEmployee}
          onImport={handlePdfImport}
          isImporting={isImporting}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          departmentFilter={departmentFilter}
          setDepartmentFilter={setDepartmentFilter}
          onAiCommand={handleAiCommand}
          isAiLoading={isAiLoading}
          isAiEnabled={!!apiKey}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          attendanceLog={attendanceLog}
          onCheckIn={handleCheckIn}
          onCheckOut={handleCheckOut}
          onSetStatus={handleSetStatus}
        />
      </main>
      {isModalOpen && (
        <EmployeeModal 
          employee={editingEmployee}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveEmployee}
        />
      )}
      {isSettingsModalOpen && (
        <SettingsModal
          currentApiKey={apiKey}
          onClose={() => setIsSettingsModalOpen(false)}
          onSave={handleSaveApiKey}
        />
      )}
    </div>
  );
};

export default AttendanceSystem;