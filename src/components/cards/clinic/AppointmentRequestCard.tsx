import { useState } from 'react';
import { Calendar as CalendarIcon, CheckCircle2, Clock, MessageSquare, Stethoscope, User, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Appointment } from '../../../types';

interface AppointmentRequestCardProps {
  appointment: Appointment;
  onApprove: (appointment: Appointment) => void;
  onDecline: (appointment: Appointment) => void;
}

export const AppointmentRequestCard = ({ appointment, onApprove, onDecline }: AppointmentRequestCardProps) => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className="bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden group transition-all">
      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-amber-400 to-orange-400" />
      
      <div 
        className="flex justify-between items-center cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex gap-3 items-center">
          <div className="w-11 h-11 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center font-bold text-lg border border-slate-200">
            {appointment.patientName?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg leading-tight">
              {appointment.patientName || 'Demo User'}
            </h3>
            {/* Show a helpful summary when collapsed */}
            <p className="text-xs text-slate-500 font-medium truncate mt-0.5 max-w-[180px]">
              {appointment.service} • {appointment.date}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-100/50 flex items-center gap-1">
            <Clock size={10} /> {t('appointmentCard.needsReview')}
          </div>
          <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {/* Collapsible Content */}
      {isExpanded && (
        <div className="mt-5 animate-in slide-in-from-top-2 fade-in duration-200">
          <div className="grid grid-cols-2 gap-3 mb-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">{t('appointmentCard.requestedService')}</p>
              <p className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                <Stethoscope size={14} className="text-teal-600" /> {appointment.service}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">{t('appointmentCard.specialist')}</p>
              <p className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                <User size={14} className="text-teal-600" /> {t('appointmentCard.dr')} {appointment.doctor.name}
              </p>
            </div>
            <div className="col-span-2 mt-1 flex items-center gap-2 text-slate-800 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                <CalendarIcon size={14} />
              </div>
              <div>
                <span className="font-bold text-sm block leading-tight">{appointment.date}</span>
                <span className="text-xs text-slate-500 font-medium">{appointment.time}</span>
              </div>
            </div>
          </div>
          
          {appointment.note && (
            <div className="mb-5 p-3.5 bg-blue-50/50 rounded-xl border border-blue-100/50 flex gap-3 items-start">
              <MessageSquare size={16} className="text-blue-400 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-700 italic leading-relaxed">“{appointment.note}”</p>
            </div>
          )}
          
          <div className="flex gap-2">
            <button 
              type="button" 
              onClick={(e) => { 
                e.stopPropagation();
                onDecline(appointment); 
              }} 
              className="flex-1 bg-white border-2 border-slate-100 hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-slate-600 font-bold py-3.5 rounded-2xl text-sm transition-all active:scale-95"
            >
              {t('appointmentCard.decline')}
            </button>
            <button 
              type="button" 
              onClick={(e) => { 
                e.stopPropagation();
                onApprove(appointment); 
              }} 
              className="flex-[2] bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-2xl text-sm transition-all active:scale-95 shadow-[0_8px_20px_rgba(2,28,55,0.25)] flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} /> {t('appointmentCard.approve')}
            </button>
          </div>
        </div>
      )}
    </article>
  );
};