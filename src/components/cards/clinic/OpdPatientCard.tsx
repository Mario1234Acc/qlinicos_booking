import { Clock, Stethoscope, UserRound } from 'lucide-react';
import type { Appointment } from '../../../types';
import { useNavigate } from 'react-router-dom';

interface OpdPatientCardProps {
  appointment: Appointment;
}

export const OpdPatientCard = ({ appointment }: OpdPatientCardProps) => {
  const navigate = useNavigate();

  return (
    <button 
      type="button" 
      onClick={() => navigate(`/clinic/patient-detail/${appointment.id}`)} 
      className="w-full text-left bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-3 hover:border-teal-200 hover:shadow-md transition-all active:scale-[0.98]"
    >
      <div className="w-10 h-10 shrink-0 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
        <UserRound size={18} />
      </div>
      
      <div className="min-w-0 flex-grow">
        <h3 className="font-bold text-slate-900 text-sm truncate">{appointment.patientName || 'Demo User'}</h3>
        <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
          <Stethoscope size={12} className="text-teal-600" /> {appointment.service}
        </p>
      </div>
      
      <div className="shrink-0 text-right">
        <p className="text-xs font-bold text-slate-700 flex items-center justify-end gap-1">
          <Clock size={12} className="text-teal-600" /> {appointment.time}
        </p>
        <p className="text-[10px] text-slate-400 mt-1">Dr. {appointment.doctor?.name}</p>
      </div>
    </button>
  );
};