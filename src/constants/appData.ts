import { Building2, ClipboardList, User, FileText, HeartPulse, Microscope, Pill, Stethoscope, TestTube2 } from 'lucide-react';
import type { Appointment, Clinic, DetailSection, Doctor, MedicalRecord, UserInfo } from '../types';

export const USER: UserInfo = {
  initials: 'DU',
  name: 'Demo User',
  avatar: 'bg-teal-100 text-teal-700',
};

export const CLINICS: Clinic[] = [
  {
    id: 1,
    name: 'Sunrise Hospital',
    type: 'Premium Hospital',
    specialties: ['General', 'Cardiology', 'Surgery', 'Pediatrics', 'Dental'],
    address: 'Phnom Penh',
    distance: '1.2 km',
    color: 'from-teal-500 to-emerald-400',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 2,
    name: 'Royal Phnom Penh',
    type: 'International Hospital',
    specialties: ['Emergency', 'Maternity', 'Orthopedics'],
    address: 'Toul Kork',
    distance: '3.5 km',
    color: 'from-blue-500 to-indigo-400',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 3,
    name: 'Japan Eye Clinic',
    type: 'Specialist',
    specialties: ['Eye Care', 'Lasik', 'Optometry'],
    address: 'BKK1',
    distance: '0.8 km',
    color: 'from-orange-400 to-red-400',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
  },
];

export const SERVICES = ['General Checkup', 'Cardiology', 'Pediatrics', 'Dental', 'Eye Care', 'Lab Test'];

export const DOCTORS: Doctor[] = [
  { id: 1, name: 'Sun Panha', specialty: 'General Medicine', exp: '8 Yrs' },
  { id: 2, name: 'Chea Vanda', specialty: 'Cardiology', exp: '12 Yrs' },
  { id: 3, name: 'Sok Mean', specialty: 'Pediatrics', exp: '5 Yrs' },
];

export const INITIAL_RECORDS: MedicalRecord[] = [
  {
    id: 1,
    patient: 'Robert Chen',
    date: 'Jul 10, 2026',
    clinic: 'Sunrise Hospital',
    status: 'Completed',
    type: 'teal',
    soap: {
      subjective: 'Patient complains of persistent tension headaches for the past 3 days, localized to the frontal region. Rates pain as 6/10.',
      objective: 'BP: 120/80 mmHg, Temp: 37.2°C, HR: 72 bpm. Neurological exam reveals normal cranial nerve function. No neck stiffness.',
      assessment: 'Primary tension-type headache. No signs of secondary causes.',
      plan: '1. Ibuprofen 400mg PRN for pain.\n2. Advised adequate hydration and stress management.\n3. Follow up in 1 week if symptoms persist.',
    },
  },
  {
    id: 2,
    patient: 'Dara Pheakdey',
    date: 'Jul 02, 2026',
    clinic: 'Japan Eye Clinic',
    status: 'Pending Result',
    type: 'blue',
    soap: {
      subjective: 'Patient reports blurred vision in the right eye over the last month.',
      objective: 'Visual Acuity: OD 20/40, OS 20/20. Slit-lamp exam normal. IOP: OD 15, OS 14.',
      assessment: 'Mild myopia in right eye.',
      plan: '1. Prescribed corrective lenses.\n2. Return for annual checkup.',
    },
  },
];

export const DEFAULT_APPOINTMENTS: Appointment[] = [
  // Today's OPD patient list for the clinic home dashboard.
  {
    id: 107,
    clinic: CLINICS[0],
    patientName: 'Srey Neang',
    service: 'General Checkup',
    doctor: DOCTORS[0],
    date: 'Jul 27, 2026',
    time: '08:30 AM',
    status: 'Approved',
    room: 'Consultation Room 1',
  },
  {
    id: 108,
    clinic: CLINICS[0],
    patientName: 'Vannak Lim',
    service: 'Cardiology',
    doctor: DOCTORS[1],
    date: 'Jul 27, 2026',
    time: '09:15 AM',
    status: 'Approved',
    room: 'Consultation Room 2',
  },
  {
    id: 109,
    clinic: CLINICS[0],
    patientName: 'Sophea Chan',
    service: 'Pediatrics',
    doctor: DOCTORS[2],
    date: 'Jul 27, 2026',
    time: '10:00 AM',
    status: 'Approved',
    room: 'Consultation Room 1',
  },
  {
    id: 110,
    clinic: CLINICS[0],
    patientName: 'Dara Sok',
    service: 'Dental',
    doctor: DOCTORS[0],
    date: 'Jul 27, 2026',
    time: '11:30 AM',
    status: 'Approved',
    room: 'Treatment Room A',
  },
  {
    id: 111,
    clinic: CLINICS[0],
    patientName: 'Malis Heng',
    service: 'Lab Test',
    doctor: DOCTORS[1],
    date: 'Jul 27, 2026',
    time: '01:30 PM',
    status: 'Approved',
    room: 'Lab / Bloodwork',
  },
  {
    id: 112,
    clinic: CLINICS[0],
    patientName: 'Rithy Keo',
    service: 'Eye Care',
    doctor: DOCTORS[2],
    date: 'Jul 27, 2026',
    time: '03:00 PM',
    status: 'Approved',
    room: 'Consultation Room 2',
  },
  {
    id: 101,
    clinic: CLINICS[0],
    service: 'General Checkup',
    doctor: DOCTORS[0],
    date: 'Jul 20, 2026',
    time: '10:00 AM',
    status: 'Approved',
  },
  {
    id: 105,
    clinic: CLINICS[0],
    patientName: 'Sok San',
    service: 'Cardiology',
    doctor: DOCTORS[1],
    date: 'Jul 21, 2026',
    time: '09:00 AM',
    status: 'Pending',
    note: 'Experiencing mild chest palpitations after morning jogs.',
  },
  {
    id: 106,
    clinic: CLINICS[0],
    patientName: 'Nita Ly',
    service: 'Pediatrics',
    doctor: DOCTORS[2],
    date: 'Jul 21, 2026',
    time: '02:00 PM',
    status: 'Pending',
    note: 'Child has had a low-grade fever for 2 days. Need a general assessment.',
  },
  {
    id: 102,
    clinic: CLINICS[2],
    service: 'Eye Care',
    doctor: DOCTORS[2],
    date: 'Jul 22, 2026',
    time: '02:30 PM',
    status: 'Pending',
  },
  {
    id: 103,
    clinic: CLINICS[1],
    service: 'Lab Test',
    doctor: DOCTORS[1],
    date: 'Jul 25, 2026',
    time: '08:00 AM',
    status: 'Ready',
  },
  {
    id: 104,
    clinic: CLINICS[0],
    service: 'Cardiology',
    doctor: DOCTORS[1],
    date: 'Jul 28, 2026',
    time: '04:00 PM',
    status: 'Call Hospital',
  },
];

export const roles = [
  { id: 'PATIENT', title: 'Patient Portal', desc: 'Book and manage appointments', icon: User },
  { id: 'CLINIC', title: 'Facility Admin', desc: 'Manage your clinic schedule', icon: Building2 },
];

export const getDetailSections = (record: (typeof INITIAL_RECORDS)[number]): DetailSection[] => [
  { title: 'Clinical Notes', icon: ClipboardList, content: `Visit at ${record.clinic} on ${record.date}. Status: ${record.status}. ${record.soap.subjective}` },
  { title: 'Diagnosis', icon: Stethoscope, content: record.soap.assessment },
  { title: 'Vital Signs', icon: HeartPulse, content: record.id === 1 ? ['Blood pressure: 120/80 mmHg', 'Temperature: 37.2°C', 'Heart rate: 72 bpm'] : ['Vital signs were stable at the time of examination.'] },
  { title: 'Physical Examinations', icon: TestTube2, content: record.soap.objective },
  { title: 'Lab Results', icon: Microscope, content: record.id === 1 ? ['No laboratory tests required for this visit.'] : ['Visual acuity: Right eye 20/40', 'Visual acuity: Left eye 20/20', 'Intraocular pressure: OD 15, OS 14'] },
  { title: 'Medications', icon: Pill, content: record.id === 1 ? ['Ibuprofen 400 mg — take as needed for pain.'] : ['No medication prescribed. Corrective lenses recommended.'] },
  { title: 'SOAP', icon: FileText, content: [`Subjective: ${record.soap.subjective}`, `Objective: ${record.soap.objective}`, `Assessment: ${record.soap.assessment}`, `Plan: ${record.soap.plan}`] },
];

export const PROVINCES = ['Phnom Penh', 'Siem Reap', 'Battambang', 'Kampot', 'Sihanoukville', 'Kandal'];

const formatDateString = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const todayDate = new Date();
const tomorrowDate = new Date();
tomorrowDate.setDate(tomorrowDate.getDate() + 1);
const nextWeekDate = new Date();
nextWeekDate.setDate(nextWeekDate.getDate() + 5);

export const DUMMY_APPOINTMENTS: Partial<Appointment>[] = [
  {
    id: 1,
    patientName: 'Sokha Chea',
    service: 'General Consultation',
    time: '09:00 AM',
    date: formatDateString(todayDate),
    doctor: { id: 101, name: 'Mengly', specialty: 'General', exp: '10 Yrs' },
    status: 'Approved',
    // --- Patient Details ---
    dob: '1992-05-15',
    gender: 'Female',
    phoneNumber: '+855 12 345 678',
    address: '#123, Street 456, Toul Kork, Phnom Penh',
    // --- Medical History ---
    clinicalNotes: 'Patient complains of mild fever, fatigue, and headache for the past 2 days. No history of severe allergies.',
    diagnosis: 'Viral upper respiratory tract infection. Mild dehydration.',
    vitalSigns: [
      'Blood Pressure: 120/80 mmHg',
      'Heart Rate: 78 bpm',
      'Temperature: 37.8°C',
      'SpO2: 98%'
    ],
    physicalExam: 'Throat slightly red. Lungs clear to auscultation. No visible rashes.'
  },
  {
    id: 2,
    patientName: 'Dara Rath',
    service: 'Blood Test & Lab',
    time: '10:30 AM',
    date: formatDateString(todayDate),
    doctor: { id: 102, name: 'Vannak', specialty: 'Lab', exp: '5 Yrs' },
    status: 'Approved',
    // --- Patient Details ---
    dob: '1985-11-22',
    gender: 'Male',
    phoneNumber: '+855 98 765 432',
    address: 'BKK1, Phnom Penh',
    // --- Medical History ---
    clinicalNotes: 'Routine annual blood test checkup.',
    diagnosis: 'Pending lab results.',
    vitalSigns: [
      'Blood Pressure: 110/70 mmHg',
      'Heart Rate: 72 bpm'
    ],
    physicalExam: 'Normal.'
  },
  {
    id: 3,
    patientName: 'Channary Tep',
    service: 'Physical Examination',
    time: '02:00 PM',
    date: formatDateString(tomorrowDate),
    doctor: { id: 101, name: 'Mengly', specialty: 'General', exp: '10 Yrs' },
    status: 'Approved',
    // --- Patient Details ---
    dob: '1990-03-10',
    gender: 'Female',
    phoneNumber: '+855 11 222 333',
    address: 'Sen Sok, Phnom Penh',
    // --- Medical History ---
    clinicalNotes: 'Pre-employment physical examination. No active complaints.',
    diagnosis: 'Healthy adult.',
    vitalSigns: [
      'Blood Pressure: 115/75 mmHg',
      'Heart Rate: 68 bpm',
      'Temperature: 36.5°C'
    ],
    physicalExam: 'All systems within normal limits. Fit for work.'
  },
  {
    id: 4,
    patientName: 'Sopheap Nguon',
    service: 'Cardiology Review',
    time: '11:00 AM',
    date: formatDateString(nextWeekDate),
    doctor: { id: 103, name: 'Sovann', specialty: 'Cardiology', exp: '15 Yrs' },
    status: 'Approved',
    // --- Patient Details ---
    dob: '1965-08-30',
    gender: 'Male',
    phoneNumber: '+855 77 888 999',
    address: 'Daun Penh, Phnom Penh',
    // --- Medical History ---
    clinicalNotes: 'Follow-up for hypertension. Patient reports occasional mild shortness of breath.',
    diagnosis: 'Essential primary hypertension. Stable.',
    vitalSigns: [
      'Blood Pressure: 135/85 mmHg',
      'Heart Rate: 74 bpm'
    ],
    physicalExam: 'Regular heart rhythm, no murmurs. Trace pedal edema.'
  }
];
