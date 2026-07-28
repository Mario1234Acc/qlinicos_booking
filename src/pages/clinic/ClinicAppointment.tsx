import { CalendarCheck } from 'lucide-react';

import { AppointmentRequestCard } from '../../components/cards/clinic/AppointmentRequestCard';
import { ClinicCalendarCard } from '../../components/cards/clinic/ClinicCalendarCard';
import { ScheduleAppointmentCard } from '../../components/cards/clinic/ScheduleAppointmentCard';
import type { Appointment } from '../../types';

interface ClinicAppointmentProps {
  appointments: Appointment[];
  activeView: 'REQUESTS' | 'SCHEDULE';
  onSelectView: (view: 'REQUESTS' | 'SCHEDULE') => void;
  onApprove: (appointment: Appointment) => void;
  onDecline: (appointment: Appointment) => void;
  pendingRequestsCount: number;
}

const formatDateString = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const ClinicAppointment = ({ appointments, activeView, onSelectView, onApprove, onDecline, pendingRequestsCount }: ClinicAppointmentProps) => {
  const pendingRequests = appointments.filter((appointment) => appointment.status === 'Pending');
  const fullSchedule = [...appointments].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const groupedSchedule = fullSchedule.reduce<Record<string, Appointment[]>>((groups, appointment) => {
    (groups[appointment.date] ??= []).push(appointment);
    return groups;
  }, {});

  return (
    <>
      <div className="px-6 mb-4 mt-52">
        <div className="flex bg-slate-200/70 backdrop-blur-md p-1.5 rounded-2xl border border-white/50 shadow-sm">
          <button type="button" onClick={() => onSelectView('REQUESTS')} className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeView === 'REQUESTS' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Requests {pendingRequestsCount > 0 && <span className="bg-amber-500 text-white px-2 py-0.5 rounded-full text-[10px] shadow-sm">{pendingRequestsCount}</span>}</button>
          <button type="button" onClick={() => onSelectView('SCHEDULE')} className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${activeView === 'SCHEDULE' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Master Schedule</button>
        </div>
      </div>

      {activeView === 'REQUESTS' && <div className="px-6 space-y-5">
        {pendingRequests.length === 0 ? <div className="text-center mt-12 bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm"><div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300"><CalendarCheck size={32} /></div><h3 className="text-slate-900 font-bold text-lg">No Pending Requests</h3><p className="text-slate-500 text-sm mt-1">Your review queue is completely clear.</p></div> : pendingRequests.map((appointment) => <AppointmentRequestCard key={appointment.id} appointment={appointment} onApprove={onApprove} onDecline={onDecline} />)}
      </div>}

      {activeView === 'SCHEDULE' && <div className="px-6 mt-2 animate-fade-in">
        <ClinicCalendarCard appointments={fullSchedule} />
        <h3 className="font-bold text-slate-900 text-xl mb-4 tracking-tight">All Tasks</h3>
        {fullSchedule.length === 0 ? <div className="text-center py-10 bg-white/50 rounded-[24px] border border-slate-100 border-dashed"><p className="text-slate-400 font-medium">Schedule is empty.</p></div> : Object.entries(groupedSchedule).map(([date, dayAppointments]) => <div key={date} className="mb-6"><div className="flex items-center gap-3 mb-4"><div className="h-px bg-slate-200 flex-grow" /><span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">{date === formatDateString(new Date()) ? 'Today' : date}</span><div className="h-px bg-slate-200 flex-grow" /></div><div className="space-y-0">{dayAppointments.map((appointment) => <ScheduleAppointmentCard key={appointment.id} appointment={appointment} />)}</div></div>)}
      </div>}
    </>
  );
};
