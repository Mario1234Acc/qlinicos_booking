import type { FileText, LucideIcon } from "lucide-react";

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

export interface HeaderProps {
  title?: string;
  user?: TelegramUser | null;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export interface UserInfo {
  initials: string;
  name: string;
  avatar: string;
}

export interface Clinic {
  id: number;
  name: string;
  type: string;
  specialties: string[];
  address: string;
  distance: string;
  color: string;
  image: string;
  coverImage?: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  workingTime?: string;
  phoneNumber?: string;
  exp: string;
}

export interface MedicalRecord {
  id: number;
  patient: string;
  date: string;
  clinic: string;
  status: string;
  type: string;
  soap: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
}

export interface Appointment {
  id: number;
  clinic: Clinic;
  service: string;
  doctor: Doctor;
  date: string;
  time: string;
  status: string;
  patientName?: string;
  note?: string;
  room?: string;
  clinicNote?: string;
  cancelReason?: string;


  dob?: string;
  gender?: string;
  phoneNumber?: string;
  address?: string;

  clinicalNotes?: string;
  diagnosis?: string;
  vitalSigns?: string[];
  physicalExam?: string;
}

export type DetailSection = {
  title: string;
  icon: typeof FileText;
  content: string | string[];
};

export interface ClinicHomeProps {
  clinicInfo: Clinic;
  appointments: Appointment[];
  onPatientClick: (appointment: Appointment) => void;
}
export interface ClinicProfileProps {
    clinicInfo: Clinic;
    services: string[];
    doctors: Doctor[];
    newService: string;
    doctorForm: { name: string; specialty: string; exp: string; workingTime: string; phoneNumber: string; };
    editingDoctor: Doctor | null;
    onClinicFieldChange: (field: keyof Clinic, value: string) => void;
    onNewServiceChange: (value: string) => void;
    onAddService: () => void;
    onRemoveService: (service: string) => void;
    onEditDoctor: (doctor: Doctor) => void;
    onSaveDoctor: () => void;
    onRemoveDoctor: (id: number) => void;
    onDoctorFormChange: (field: 'name' | 'specialty' | 'exp' | 'workingTime' | 'phoneNumber', value: string) => void;
    onClearEditingDoctor?: () => void;
}

export interface Section {
  title: string;
  icon: LucideIcon;
  content: string | string[];
}
