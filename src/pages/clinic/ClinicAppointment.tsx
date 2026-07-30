import { CalendarCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppointmentRequestCard } from '../../components/cards/clinic/AppointmentRequestCard';
import { ClinicCalendarCard } from '../../components/cards/clinic/ClinicCalendarCard';
import type { Appointment } from '../../types';

interface ClinicAppointmentProps {
  appointments: Appointment[];
  activeView: 'REQUESTS' | 'SCHEDULE';
  onSelectView: (view: 'REQUESTS' | 'SCHEDULE') => void;
  onApprove: (appointment: Appointment) => void;
  onDecline: (appointment: Appointment) => void;
  pendingRequestsCount: number;
}

export const ClinicAppointment = ({ 
  appointments, 
  activeView, 
  onSelectView, 
  onApprove, 
  onDecline, 
  pendingRequestsCount 
}: ClinicAppointmentProps) => {
  const { t } = useTranslation();
  const pendingRequests = appointments.filter((appointment) => appointment.status === 'Pending');

  return (
    <>
      <div className="px-6 mb-4 mt-52">
        <div className="flex bg-teal-50 backdrop-blur-md p-1 rounded-2xl border border-primary/15 shadow-sm">
          <button 
            type="button" 
            onClick={() => onSelectView('REQUESTS')} 
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeView === 'REQUESTS' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t('clinicAppointment.requests')} 
            {pendingRequestsCount > 0 && (
              <span className="bg-amber-500 text-white px-2 py-0.5 rounded-full text-[10px] shadow-sm">
                {pendingRequestsCount}
              </span>
            )}
          </button>
          <button 
            type="button" 
            onClick={() => onSelectView('SCHEDULE')} 
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${activeView === 'SCHEDULE' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t('clinicAppointment.masterSchedule')}
          </button>
        </div>
      </div>

      {activeView === 'REQUESTS' && (
        <div className="px-6 space-y-2">
          {pendingRequests.length === 0 ? (
            <div className="text-center bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <CalendarCheck size={32} />
              </div>
              <h3 className="text-slate-900 font-bold text-lg">{t('clinicAppointment.noRequestsTitle')}</h3>
              <p className="text-slate-500 text-sm mt-1">{t('clinicAppointment.noRequestsDesc')}</p>
            </div>
          ) : (
            pendingRequests.map((appointment) => (
              <AppointmentRequestCard 
                key={appointment.id} 
                appointment={appointment} 
                onApprove={onApprove} 
                onDecline={onDecline}
              />
            ))
          )}
        </div>
      )}

      {activeView === 'SCHEDULE' && (
        <div className="px-6 mt-2 animate-fade-in">
          <ClinicCalendarCard />
        </div>
      )}
    </>
  );
};