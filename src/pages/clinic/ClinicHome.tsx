import { useTranslation } from 'react-i18next';
import { DUMMY_APPOINTMENTS } from '@/constants/appData';
import { OpdPatientCard } from '../../components/cards/clinic/OpdPatientCard';
import type { Appointment } from '@/types';

const isToday = (date: string) => {
  const appointmentDate = new Date(date);
  const today = new Date();
  return appointmentDate.getFullYear() === today.getFullYear()
    && appointmentDate.getMonth() === today.getMonth()
    && appointmentDate.getDate() === today.getDate();
};

export const ClinicHome = () => {
  const { t, i18n } = useTranslation();
  
  const todayAppointments = DUMMY_APPOINTMENTS.filter((appointment) => isToday(appointment.date as string));

  const todayLabel = new Intl.DateTimeFormat(i18n.language === 'km' ? 'km-KH' : 'en-US', { 
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  }).format(new Date());

  return (
    <div className="px-6 space-y-6 mt-52">
      <section>
        <div className="flex items-end justify-between mb-3">
          <span className="text-xs font-medium text-slate-400">{todayLabel}</span>
        </div>
        {
          todayAppointments.length > 0 ? (
            <div className="space-y-3">
              {todayAppointments.map((appointment) => (
                <OpdPatientCard key={appointment.id} appointment={appointment as Appointment} />
              ))}
            </div>
          ) : (
            <div className="text-center bg-white rounded-2xl border border-dashed border-slate-200 py-8 px-4">
              <p className="font-bold text-slate-700">{t('clinicHome.noPatients')}</p>
              <p className="text-sm text-slate-400 mt-1">{t('clinicHome.noPatientsDesc')}</p>
            </div>
          )
        }
      </section>
    </div>
  );
};