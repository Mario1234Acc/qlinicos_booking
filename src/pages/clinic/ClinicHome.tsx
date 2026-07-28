import type { ClinicHomeProps } from '../../types';
import { OpdPatientCard } from '../../components/cards/clinic/OpdPatientCard';

const isToday = (date: string) => {
  const appointmentDate = new Date(date);
  const today = new Date();
  return appointmentDate.getFullYear() === today.getFullYear()
    && appointmentDate.getMonth() === today.getMonth()
    && appointmentDate.getDate() === today.getDate();
};

export const ClinicHome = ({ appointments }: ClinicHomeProps) => {
  const todayAppointments = appointments.filter((appointment) => isToday(appointment.date));
  const todayLabel = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date());

  return (
    <div className="px-6 space-y-6 mt-52">
      <section>
        <div className="flex items-end justify-between mb-3">
          <span className="text-xs font-medium text-slate-400">{todayLabel}</span>
        </div>
        {
          todayAppointments.length > 0 ?
            <div className="space-y-3">
              {todayAppointments.map((appointment) => <OpdPatientCard key={appointment.id} appointment={appointment} />)}
            </div>
            : <div className="text-center bg-white rounded-2xl border border-dashed border-slate-200 py-8 px-4">
              <p className="font-bold text-slate-700">No OPD patients today</p>
              <p className="text-sm text-slate-400 mt-1">Today’s confirmed patient visits will appear here.</p>
            </div>}
      </section>
    </div>
  );
};
