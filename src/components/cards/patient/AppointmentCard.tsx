import { Phone } from 'lucide-react';

import type { Appointment } from '../../../types';
import { getAppointmentStatusDisplay } from '../../../utils/appointment';

interface AppointmentCardProps {
  appointment: Appointment;
  onStatusClick: (appointment: Appointment) => void;
}

export const AppointmentCard = ({ appointment, onStatusClick }: AppointmentCardProps) => {
  const status = appointment.status || 'Approved';
  const statusCfg = getAppointmentStatusDisplay(status);
  const StatusIcon = statusCfg.icon;

  return (
    <article className="p-5 rounded-[24px] bg-white shadow-sm border border-zinc-100 relative overflow-hidden group">
      <div className="flex justify-between items-start mb-3 relative z-10">
        <div>
          <h3 className="font-bold text-zinc-900 text-lg leading-tight mb-1">{appointment.clinic.name}</h3>
          <p className="text-zinc-500 text-xs font-medium">{appointment.service} • {appointment.date} at {appointment.time}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-50 relative z-10">
        <div className="text-sm font-medium text-zinc-700">Dr. {appointment.doctor.name}</div>
        <button
          type="button"
          onClick={() => onStatusClick(appointment)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 ${statusCfg.style} border border-transparent hover:border-current/20`}
        >
          <StatusIcon size={12} strokeWidth={2.5} /> {status} <Phone size={10} className="ml-0.5 opacity-60" />
        </button>
      </div>
    </article>
  );
};
