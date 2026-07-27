import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { Appointment } from '../../../types';

interface ClinicCalendarCardProps {
  appointments: Appointment[];
}

const formatDateString = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const ClinicCalendarCard = ({ appointments }: ClinicCalendarCardProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  return (
    <section className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 mb-8">
      <div className="flex justify-between items-center mb-6">
        <button type="button" aria-label="Previous month" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"><ChevronLeft size={18} /></button>
        <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest">{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h3>
        <button type="button" aria-label="Next month" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"><ChevronRight size={18} /></button>
      </div>
      <div className="grid grid-cols-7 gap-y-4 gap-x-1 text-center">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => <div key={day} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{day}</div>)}
        {Array.from({ length: firstDayOfMonth }).map((_, index) => <div key={`empty-${index}`} />)}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
          const isSelected = selectedDate.toDateString() === date.toDateString();
          const hasAppointment = appointments.some((appointment) => appointment.date === formatDateString(date));
          const style = isSelected ? 'bg-teal-600 text-white shadow-md' : hasAppointment ? 'bg-teal-50 text-teal-700 border border-teal-100 hover:bg-teal-100 font-bold' : 'text-slate-700 hover:bg-slate-100';
          return <button key={day} type="button" onClick={() => setSelectedDate(date)} className={`w-9 h-9 mx-auto rounded-full flex items-center justify-center text-sm font-semibold transition-all ${style}`}>{day}</button>;
        })}
      </div>
    </section>
  );
};
