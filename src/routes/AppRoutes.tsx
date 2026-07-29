import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import type { TelegramUser } from '../components/common/Header';
import { CLINICS } from '../constants/appData';
import { RoleSelectionScreen } from '../pages/RoleSelectionScreen';
import { ClinicDashboardScreen } from '../pages/clinic/ClinicDashboardScreen';
import { AppointmentScreen } from '../pages/patient/AppointmentScreen';
import { ClinicDetailScreen } from '../pages/patient/ClinicDetailScreen';
import { HomeScreen } from '../pages/patient/HomeScreen';
import { ProfileScreen } from '../pages/patient/ProfileScreen';
import { RecordScreen } from '../pages/patient/RecordScreen';
import { MedicalHistoryDetailScreen } from '../pages/patient/MedicalHistoryDetailScreen';
import type { Appointment } from '../types';
import { PatientLayout } from '@/components/layout/PatientLayout';
import PatientMedicalHistory from '@/pages/clinic/PatientMedicalHistory';
import PatientDetail from '@/pages/clinic/PatientDetail';

interface AppRoutesProps {
  currentUser: TelegramUser | null;
  globalAppointments: Appointment[];
  updateAppointment: (id: number, updates: Partial<Appointment>) => void;
  handleBookingConfirm: (details: Appointment) => void;
}

const PatientClinicDetailRoute = ({ handleBookingConfirm }: { handleBookingConfirm: (details: Appointment) => void }) => {
  const { clinicId } = useParams();
  const clinic = CLINICS.find((item) => item.id === Number(clinicId));

  if (!clinic) {
    return <Navigate to="/patient/home" replace />;
  }

  return <ClinicDetailScreen clinic={clinic} onBook={handleBookingConfirm} />;
};

export const AppRoutes = ({ currentUser, globalAppointments, updateAppointment, handleBookingConfirm }: AppRoutesProps) => {
  return (
    <Routes>
      <Route path="/" element={<RoleSelectionScreen />} />

      <Route path="/clinic">
        <Route index element={<Navigate to="/clinic/dashboard" replace />} />
        <Route
          path="dashboard"
          element={<ClinicDashboardScreen activeTab="Home" appointments={globalAppointments} updateAppointment={updateAppointment} />}
        />
        <Route
          path="home"
          element={<ClinicDashboardScreen activeTab="Home" appointments={globalAppointments} updateAppointment={updateAppointment} />}
        />
        <Route
          path="appointment"
          element={<ClinicDashboardScreen activeTab="Appointment" appointments={globalAppointments} updateAppointment={updateAppointment} />}
        />
        <Route
          path="profile"
          element={<ClinicDashboardScreen activeTab="Profile" appointments={globalAppointments} updateAppointment={updateAppointment} />}
        />
        <Route path="patient-detail/:id" element={<PatientDetail />} />
        <Route path="patient-medical-history/:id" element={<PatientMedicalHistory />} />
      </Route>

      <Route
        path="/patient"
        element={
          <PatientLayout
            currentUser={currentUser}
            globalAppointments={globalAppointments}
            updateAppointment={updateAppointment}
            handleBookingConfirm={handleBookingConfirm}
          />
        }
      >
        <Route index element={<Navigate to="/patient/home" replace />} />
        <Route path="home" element={<HomeScreen />} />
        <Route path="clinic/:clinicId" element={<PatientClinicDetailRoute handleBookingConfirm={handleBookingConfirm} />} />
        <Route path="appointment" element={<AppointmentScreen />} />
        <Route path="record" element={<RecordScreen />} />
        <Route path="record/:recordId" element={<MedicalHistoryDetailScreen />} />
        <Route path="profile" element={<ProfileScreen />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
