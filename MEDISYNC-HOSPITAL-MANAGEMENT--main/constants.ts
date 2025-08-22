
import type { User, Doctor, Appointment, MedicalRecord, Bill, Ambulance } from './types';
import { AppointmentStatus } from './types';

// Mock data is now fetched from the backend. These are left empty or can be removed.
export const MOCK_USERS: { [key in 'patient' | 'doctor' | 'admin']: User } = {} as any;
export const MOCK_DOCTORS: Doctor[] = [];
export const MOCK_APPOINTMENTS: Appointment[] = [];
export const MOCK_RECORDS: MedicalRecord[] = [];
export const MOCK_BILLS: Bill[] = [];
export const MOCK_AMBULANCES: Ambulance[] = [];


export const SPECIALIZATIONS = ['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'General'];
export const LANGUAGES = ['English', 'Spanish', 'Mandarin', 'Korean', 'French'];
export const HOSPITAL_BRANCHES = ['Medisync General', 'Medisync Central', 'Medisync Childrens'];