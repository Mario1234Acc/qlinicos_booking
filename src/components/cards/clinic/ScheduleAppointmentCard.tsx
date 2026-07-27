import { CheckCircle2 } from 'lucide-react';

import type { Appointment } from '../../../types';

interface ScheduleAppointmentCardProps {
  appointment: Appointment;
}

export const ScheduleAppointmentCard = ({ appointment }: ScheduleAppointmentCardProps) => {
  const statusStyle = appointment.status === 'Approved' ? 'bg-teal-50 text-teal-700' : appointment.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500';

  return (
    <article className="flex gap-4">
      <div className="w-8 shrink-0 flex flex-col items-center pt-8 relative"><span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest -rotate-90 whitespace-nowrap absolute top-12">{appointment.time}</span></div>
      <div className="relative border-l-2 border-slate-100/80 pl-6 pb-6 w-full group">
        <div className={`absolute -left-[5px] top-6 w-2 h-2 rounded-full ${appointment.status === 'Approved' ? 'bg-teal-500 ring-4 ring-teal-50' : appointment.status === 'Pending' ? 'bg-amber-400 ring-4 ring-amber-50' : 'bg-slate-300 ring-4 ring-slate-50'}`} />
        <div className="bg-white hover:bg-teal-50/30 p-5 rounded-[24px] border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-2"><h4 className="font-bold text-slate-900 text-lg">{appointment.patientName || 'Demo User'}</h4><span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${statusStyle}`}>{appointment.status}</span></div>
          <p className="text-xs text-slate-500 mb-3 leading-relaxed">Consultation regarding {appointment.service.toLowerCase()} with Dr. {appointment.doctor.name}.</p>
          <div className="flex justify-between items-center pt-3 border-t border-slate-50"><span className="text-[11px] font-semibold text-slate-400">Room: {appointment.room || 'TBD'}</span><span className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400"><CheckCircle2 size={12} /></span></div>
        </div>
      </div>
    </article>
  );
};
