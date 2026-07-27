import { Calendar, FileText, Home, User } from 'lucide-react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Header } from '../common/Header';
import type { TelegramUser } from '../common/Header';
import type { Appointment } from '../../types';

interface PatientLayoutProps {
  currentUser: TelegramUser | null;
  globalAppointments: Appointment[];
  updateAppointment: (id: number, updates: Partial<Appointment>) => void;
  handleBookingConfirm: (details: Appointment) => void;
}

export const PatientLayout = ({ currentUser, globalAppointments, updateAppointment, handleBookingConfirm }: PatientLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isDetailScreen = /^\/patient\/(clinic\/\d+|record\/\d+)$/.test(location.pathname);

  const tabs = [
    { name: 'Home', path: '/patient/home', icon: Home },
    { name: 'Appointment', path: '/patient/appointment', icon: Calendar },
    { name: 'Record', path: '/patient/record', icon: FileText },
    { name: 'Profile', path: '/patient/profile', icon: User },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center font-sans selection:bg-teal-200">
      <div className="w-full h-full bg-zinc-50 flex flex-col relative overflow-hidden">
        {!isDetailScreen && <Header user={currentUser} />}

        <div className="overflow-y-auto flex-grow flex flex-col h-full relative pb-28">
          <Outlet
            context={{
              currentUser,
              globalAppointments,
              updateAppointment,
              handleBookingConfirm,
            }}
          />
        </div>

        <div className="absolute bottom-6 left-0 right-0 px-6 z-30">
          <nav className="bg-white absolute mx-5 bottom-0 left-0 right-0 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-full py-3.5 px-6 flex justify-between items-center border border-zinc-100">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname === tab.path || (tab.path === '/patient/home' && location.pathname.startsWith('/patient/clinic'));

              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => navigate(tab.path)}
                  className={`relative flex flex-col items-center gap-1 transition-all duration-300 p-2 rounded-xl ${
                    isActive ? 'text-teal-600' : 'text-zinc-400 hover:text-zinc-600'
                  }`}
                >
                  <Icon
                    size={24}
                    strokeWidth={isActive ? 2.5 : 2}
                    className={isActive ? 'transform -translate-y-0.5' : ''}
                  />
                  {isActive && <div className="absolute bottom-0 w-1 h-1 bg-teal-600 rounded-full" />}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
};
