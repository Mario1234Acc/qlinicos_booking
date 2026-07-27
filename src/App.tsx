import { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import type { TelegramUser } from './components/common/Header';
import { DEFAULT_APPOINTMENTS } from './constants/appData';
import { AppRoutes } from './routes/AppRoutes';
import type { Appointment } from './types';

const WebApp = (window as any).Telegram?.WebApp;

export default function App() {
  const [globalAppointments, setGlobalAppointments] = useState<Appointment[]>(DEFAULT_APPOINTMENTS);

  const [currentUser] = useState<TelegramUser | null>(() => {
    const tgUser = WebApp?.initDataUnsafe?.user;
    return tgUser
      ? {
          id: tgUser.id,
          first_name: tgUser.first_name || '',
          last_name: tgUser.last_name || undefined,
          username: tgUser.username || undefined,
          photo_url: tgUser.photo_url || undefined,
          phone_number: tgUser.phone_number || undefined,
        }
      : null;
  });

  useEffect(() => {
    if (WebApp) {
      WebApp.ready();
      WebApp.expand();
    }
  }, []);

  const updateAppointment = (id: number, updates: Partial<Appointment>) => {
    setGlobalAppointments((prev) => prev.map((apt) => (apt.id === id ? { ...apt, ...updates } : apt)));
  };

  const handleBookingConfirm = (details: Appointment) => {
    const newApt: Appointment = { ...details, id: Date.now(), status: 'Pending' };
    setGlobalAppointments((prev) => [newApt, ...prev]);
  };

  return (
    <BrowserRouter>
      <div className="min-h-[100dvh] bg-gray-800 flex justify-center selection:bg-teal-200">
        <div className="telegram-mini-app">
          <AppRoutes
            currentUser={currentUser}
            globalAppointments={globalAppointments}
            updateAppointment={updateAppointment}
            handleBookingConfirm={handleBookingConfirm}
          />
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
            @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
            @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
            .animate-fade-in { animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
            .animate-slide-in-right { animation: slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          `,
          }}
        />
      </div>
    </BrowserRouter>
  );
}
