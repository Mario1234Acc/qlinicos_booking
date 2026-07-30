import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Stethoscope } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import type { Appointment } from '../../../types';
import { DUMMY_APPOINTMENTS } from '@/constants/appData';

const formatDateString = (date: Date) => 
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const tomorrowDate = new Date();
tomorrowDate.setDate(tomorrowDate.getDate() + 1);
const nextWeekDate = new Date();
nextWeekDate.setDate(nextWeekDate.getDate() + 5);

export const ClinicCalendarCard = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigate();

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const appointments = DUMMY_APPOINTMENTS as Appointment[];

  const selectedDateFormatted = formatDateString(selectedDate);
  const dayAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDateFormatted
  );

  // Dynamic Date Formatters for localization
  const locale = i18n.language === 'km' ? 'km-KH' : 'en-US';
  const monthName = new Intl.DateTimeFormat(locale, { month: 'long' }).format(currentMonth);
  const selectedDateLabel = new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'short', day: 'numeric' }).format(selectedDate);

  const daysOfWeek = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

  return (
    <section className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 mb-8">
      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-6">
        <button 
          type="button" 
          aria-label="Previous month" 
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} 
          className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest">
          {monthName} {currentMonth.getFullYear()}
        </h3>
        <button 
          type="button" 
          aria-label="Next month" 
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} 
          className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-y-4 gap-x-1 text-center">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {t(`clinicCalendar.days.${day}`)}
          </div>
        ))}
        
        {Array.from({ length: firstDayOfMonth }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}
        
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
          const isSelected = selectedDate.toDateString() === date.toDateString();
          const hasAppointment = appointments.some((appointment) => appointment.date === formatDateString(date));
          
          const style = isSelected 
            ? 'bg-teal-600 text-white shadow-md' 
            : hasAppointment 
              ? 'bg-teal-50 text-teal-700 border border-teal-100 hover:bg-teal-100 font-bold' 
              : 'text-slate-700 hover:bg-slate-100';
              
          return (
            <button 
              key={day} 
              type="button" 
              onClick={() => setSelectedDate(date)} 
              className={`w-9 h-9 mx-auto rounded-full flex items-center justify-center text-sm font-semibold transition-all ${style}`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Appointments List for the Selected Date */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-slate-800 text-sm">
            {selectedDateLabel}
          </h4>
          {dayAppointments.length > 0 && (
            <span className="text-[10px] font-bold bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full border border-teal-100">
              {dayAppointments.length} {dayAppointments.length === 1 ? t('clinicCalendar.appt') : t('clinicCalendar.appts')}
            </span>
          )}
        </div>

        {dayAppointments.length > 0 ? (
          <div className="space-y-3">
            {dayAppointments.map((app) => (
              <div 
                onClick={() => navigation(`/clinic/patient-detail/${app.id}`)} 
                key={app.id} 
                className="p-4 bg-gray-50 rounded-[20px] border border-slate-100 flex justify-between items-center hover:border-teal-200 hover:shadow-sm transition-all cursor-pointer"
              >
                <div>
                  <p className="font-bold text-sm text-slate-900 truncate">
                    {app.patientName || 'Demo User'}
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 flex items-center gap-1.5">
                    <Stethoscope size={12} className="text-teal-600" /> 
                    {app.service}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-slate-800 flex items-center justify-end gap-1.5">
                    <Clock size={14} className="text-teal-600" /> 
                    {app.time}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium mt-1">
                    {t('clinicCalendar.dr')} {app.doctor?.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 bg-slate-50 rounded-[20px] border border-dashed border-slate-200 text-center">
            <p className="text-sm font-bold text-slate-400">{t('clinicCalendar.noAppts')}</p>
            <p className="text-xs text-slate-400 mt-1">{t('clinicCalendar.enjoyFreeTime')}</p>
          </div>
        )}
      </div>
    </section>
  );
};