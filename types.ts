export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  ON_LEAVE = 'ON_LEAVE',
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Employee {
  id: number;
  name: string;
  position: string;
  avatarUrl: string;
  email: string;
  department: string;
}

export interface AttendanceRecord {
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
}

export interface AttendanceLog {
  [date: string]: { // Date format: YYYY-MM-DD
    [employeeId: number]: AttendanceRecord;
  };
}

export type AIAction = 'filter' | 'search' | 'answer' | 'error';

export interface AIPayload {
  searchTerm?: string;
  status?: AttendanceStatus;
  department?: string;
  text?: string;
}

export interface AICommandResponse {
  action: AIAction;
  payload: AIPayload;
}