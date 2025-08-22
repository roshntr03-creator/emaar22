import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './utils/dateUtils';
import { AuthProvider } from './contexts/AuthContext';
import i18n from 'i18next';
import { initReactI18next, I18nextProvider } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // General
      appTitle: "Attendance Management System",
      loadingApp: "Loading Application...",
      loadingData: "Loading employee data...",
      
      // Login
      loginTitle: "Attendance Management System",
      loginSubtitle: "Please sign in to continue",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      loginButton: "Sign In",
      loggingInButton: "Signing In...",
      demoCredentials: "Demo: admin@example.com / password",
      errorInvalidCredentials: "The email or password you entered is incorrect.",
      
      // Header
      welcome: "Welcome, <1>{{name}}</1>",
      logout: "Logout",
      logoutMobile: "Logout",
      language: "Language",
      switchToAr: "العربية",
      switchToEn: "English",
      settings: "Settings",

      // Dashboard
      totalEmployees: "Total Employees",
      present: "Present",
      absent: "Absent",
      onLeave: "On Leave",

      // Date Navigator
      attendanceLogFor: "Attendance Log for",
      previousDay: "Previous Day",
      nextDay: "Next Day",
      today: "Today",
      
      // Employee List Header
      importFromPDF: "Import from PDF",
      processing: "Processing...",
      addEmployee: "Add Employee",
      searchPlaceholder: "Search for an employee...",
      allStatuses: "All Statuses",
      allDepartments: "All Departments",

      // AI Command Bar
      aiPlaceholder: "Ask your AI assistant... (e.g., Who is absent today?)",
      aiPlaceholderDisabled: "Set your API key in settings to enable AI",
      aiThinking: "Thinking...",
      aiSubmit: "Send",
      
      // Employee List
      employee: "Employee",
      department: "Department",
      status: "Status",
      checkInTimeTitle: "Attendance Time",
      actions: "Actions",
      noResults: "No results match your search.",
      
      // Employee Row
      checkInTimeLabel: "In:",
      checkOutTimeLabel: "Out:",
      notRecorded: "Not recorded",
      checkIn: "Check-in",
      checkOut: "Check-out",
      setLeave: "Leave",
      setAbsent: "Absent",
      edit: "Edit {{name}}",
      delete: "Delete {{name}}",
      
      // Employee Modal
      editEmployeeTitle: "Edit Employee Information",
      addEmployeeTitle: "Add New Employee",
      nameLabel: "Name",
      positionLabel: "Position",
      fillAllFieldsAlert: "Please fill in all fields.",
      cancel: "Cancel",
      save: "Save",
      
      // Settings Modal
      settingsTitle: "Settings",
      settingsDescription: "Configure your application settings. The AI Assistant requires a Google Gemini API key.",
      apiKeyLabel: "Google Gemini API Key",
      apiKeyPlaceholder: "Enter your API key here",
      showApiKey: "Show API Key",
      hideApiKey: "Hide API Key",
      
      // Attendance System Alerts
      fetchDataError: "Failed to load initial data.",
      updateAttendanceError: "Failed to update attendance record.",
      deleteConfirm: "Are you sure you want to delete this employee? All their attendance records will be removed.",
      deleteEmployeeError: "Failed to delete employee.",
      saveEmployeeError: "Failed to save employee data.",
      pdfImportSuccess: "Successfully imported {{count}} new employees!",
      pdfImportNoNew: "No new employees found. They may already exist or the file format is not supported.",
      pdfImportError: "An error occurred while processing the PDF file. Make sure the file is not corrupted.",
      aiGenericError: "An error occurred while communicating with the AI assistant.",
      aiUnexpectedResponse: "Unexpected response from the AI assistant.",
      apiKeyMissingError: "Gemini API key is not configured. Please set it in the settings.",
      apiKeySavedSuccess: "API Key saved successfully!",

      // Enums
      PRESENT: "Present",
      ABSENT: "Absent",
      ON_LEAVE: "On Leave",
    },
  },
  ar: {
    translation: {
      // General
      appTitle: "نظام إدارة الحضور والإنصراف",
      loadingApp: "جاري تحميل التطبيق...",
      loadingData: "جاري تحميل بيانات الموظفين...",

      // Login
      loginTitle: "نظام إدارة الحضور",
      loginSubtitle: "الرجاء تسجيل الدخول للمتابعة",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      loginButton: "تسجيل الدخول",
      loggingInButton: "جاري الدخول...",
      demoCredentials: "للتجربة: admin@example.com / password",
      errorInvalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      
      // Header
      welcome: "أهلاً بك، <1>{{name}}</1>",
      logout: "خروج",
      logoutMobile: "خروج",
      language: "اللغة",
      switchToAr: "العربية",
      switchToEn: "English",
      settings: "الإعدادات",

      // Dashboard
      totalEmployees: "إجمالي الموظفين",
      present: "الحاضرون",
      absent: "الغائبون",
      onLeave: "في إجازة",
      
      // Date Navigator
      attendanceLogFor: "سجل الحضور لـِ",
      previousDay: "اليوم السابق",
      nextDay: "اليوم التالي",
      today: "اليوم",
      
      // Employee List Header
      importFromPDF: "استيراد من PDF",
      processing: "جاري المعالجة...",
      addEmployee: "إضافة موظف",
      searchPlaceholder: "ابحث عن موظف...",
      allStatuses: "كل الحالات",
      allDepartments: "كل الأقسام",
      
      // AI Command Bar
      aiPlaceholder: "اسأل مساعدك الذكي... (مثال: من غائب اليوم؟)",
      aiPlaceholderDisabled: "أدخل مفتاح API في الإعدادات لتفعيل الذكاء الاصطناعي",
      aiThinking: "جاري التفكير...",
      aiSubmit: "إرسال",

      // Employee List
      employee: "الموظف",
      department: "القسم",
      status: "الحالة",
      checkInTimeTitle: "وقت الحضور",
      actions: "إجراءات",
      noResults: "لا توجد نتائج مطابقة لبحثك.",

      // Employee Row
      checkInTimeLabel: "دخول:",
      checkOutTimeLabel: "خروج:",
      notRecorded: "لم يسجل",
      checkIn: "تسجيل حضور",
      checkOut: "تسجيل انصراف",
      setLeave: "إجازة",
      setAbsent: "غائب",
      edit: "تعديل {{name}}",
      delete: "حذف {{name}}",
      
      // Employee Modal
      editEmployeeTitle: "تعديل بيانات الموظف",
      addEmployeeTitle: "إضافة موظف جديد",
      nameLabel: "الاسم",
      positionLabel: "الوظيفة",
      fillAllFieldsAlert: "الرجاء تعبئة جميع الحقول.",
      cancel: "إلغاء",
      save: "حفظ",
      
      // Settings Modal
      settingsTitle: "الإعدادات",
      settingsDescription: "قم بتكوين إعدادات التطبيق. يتطلب المساعد الذكي مفتاح Google Gemini API.",
      apiKeyLabel: "مفتاح Google Gemini API",
      apiKeyPlaceholder: "أدخل مفتاح API الخاص بك هنا",
      showApiKey: "إظهار مفتاح API",
      hideApiKey: "إخفاء مفتاح API",
      
      // Attendance System Alerts
      fetchDataError: "فشل تحميل البيانات الأولية.",
      updateAttendanceError: "فشل تحديث سجل الحضور.",
      deleteConfirm: "هل أنت متأكد من حذف هذا الموظف؟ سيتم حذف جميع سجلات حضوره.",
      deleteEmployeeError: "فشل حذف الموظف.",
      saveEmployeeError: "فشل حفظ بيانات الموظف.",
      pdfImportSuccess: "تم استيراد {{count}} موظف جديد بنجاح!",
      pdfImportNoNew: "لم يتم العثور على موظفين جدد. قد يكونون موجودين بالفعل أو أن صيغة الملف غير مدعومة.",
      pdfImportError: "حدث خطأ أثناء معالجة ملف PDF. تأكد من أن الملف غير تالف.",
      aiGenericError: "حدث خطأ أثناء التواصل مع المساعد الذكي.",
      aiUnexpectedResponse: "استجابة غير متوقعة من المساعد الذكي.",
      apiKeyMissingError: "لم يتم تكوين مفتاح Gemini API. الرجاء إضافته في الإعدادات.",
      apiKeySavedSuccess: "تم حفظ مفتاح API بنجاح!",
      
      // Enums
      PRESENT: "حاضر",
      ABSENT: "غائب",
      ON_LEAVE: "إجازة",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    detection: {
      order: ['queryString', 'cookie', 'localStorage', 'sessionStorage', 'navigator', 'htmlTag'],
      caches: ['cookie'],
    },
    interpolation: {
      escapeValue: false, 
    },
    react: {
      useSuspense: true,
    },
  }).then(() => {
    const rootElement = document.getElementById('root');
    if (!rootElement) {
      throw new Error("Could not find root element to mount to");
    }

    const LoadingFallback = () => (
        <div className="flex items-center justify-center min-h-screen bg-slate-100">
            <div className="text-xl font-semibold text-slate-700">Loading Application...</div>
        </div>
    );

    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <Suspense fallback={<LoadingFallback />}>
          <I18nextProvider i18n={i18n}>
            <AuthProvider>
              <App />
            </AuthProvider>
          </I18nextProvider>
        </Suspense>
      </React.StrictMode>
    );
  });