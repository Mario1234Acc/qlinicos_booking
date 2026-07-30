import { logoQlinicOS } from '@/constants/icons';
import { ChevronLeft, Globe } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { HeaderProps, TelegramUser } from '@/types';

const getInitials = (user: TelegramUser) => {
  const first = user.first_name?.[0] || '';
  const last = user.last_name?.[0] || '';
  return (first + last).toUpperCase() || '👤';
};

export const Header = ({ title, user, onBack, rightAction }: HeaderProps) => {
  const { t, i18n } = useTranslation();
  const [showLangDialog, setShowLangDialog] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('common.goodMorning');
    if (hour < 18) return t('common.goodAfternoon');
    return t('common.goodEvening');
  };

  const greeting = getGreeting();
  const initials = user ? getInitials(user) : 'D';

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setShowLangDialog(false);
  };

  return (
    <header className="px-6 py-4 flex items-center justify-between bg-zinc-50/80 backdrop-blur-md sticky top-0 z-20 border-zinc-100">
      {onBack ? (
        <button
          onClick={onBack}
          type="button"
          className="p-2 -ml-2 text-zinc-800 hover:bg-white rounded-full transition-all active:scale-90 shadow-sm border border-zinc-100 bg-white"
        >
          <ChevronLeft size={20} />
        </button>
      ) : user ? (
        <div className="flex items-center justify-between w-full">
          <div className='className="flex items-center gap-3"'>
            <div>
              {user.photo_url ? (
                <img
                  src={user.photo_url}
                  alt={user.first_name}
                  className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-lg shadow-sm border-2 border-white">
                  {initials}
                </div>
              )}
            </div>
            <div>
              <p className="text-xs text-zinc-500 font-medium">{greeting}</p>
              <h1 className="text-lg font-bold text-zinc-900 tracking-tight leading-tight">
                {user.first_name} {user.last_name || ''}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Change Language"
              onClick={() => setShowLangDialog(true)}
              className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-white backdrop-blur-md border border-teal-100 hover:bg-teal-200 active:scale-95 transition-all"
            >
              <Globe className='text-teal-500' size={22} />
            </button>

            <button
              className="w-10 h-10 overflow-hidden flex items-center rounded-full justify-center"
            >
              <img src={logoQlinicOS} alt="QlinicOS Logo" className="w-15 h-15 object-cover" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between w-full">
          <div className='flex items-center gap-3'>
            <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg shadow-sm border-2 border-white">
              {initials}
            </div>
            <div>
              <p className="text-xs text-zinc-500 font-medium">{greeting}</p>
              <h1 className="text-lg font-bold text-zinc-900 tracking-tight leading-tight">
                {t('common.demoUser')}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Change Language"
              onClick={() => setShowLangDialog(true)}
              className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-white backdrop-blur-md border border-teal-100 hover:bg-teal-200 active:scale-95 transition-all"
            >
              <Globe className='text-teal-500' size={22} />
            </button>

            <button
              className="w-10 h-10 overflow-hidden flex items-center rounded-full justify-center"
            >
              <img src={logoQlinicOS} alt="QlinicOS Logo" className="w-15 h-15 object-cover" />
            </button>
          </div>
        </div>
      )}

      {/* Center Title */}
      {title && (
        <h1 className="text-lg font-bold text-zinc-900 tracking-tight absolute left-1/2 transform -translate-x-1/2">
          {title}
        </h1>
      )}

      {/* Right Action Button Slot */}
      {rightAction && (
        <div className="flex justify-end min-w-[48px]">{rightAction}</div>
      )}

      {/* shadcn Dialog Component for Language Selection */}
      <Dialog open={showLangDialog} onOpenChange={setShowLangDialog}>
        <DialogContent className="sm:max-w-md rounded-[32px] p-6 bg-white border-zinc-100 shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-zinc-900">{t('clinicDashboard.selectLanguage')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <Button
              variant="outline"
              onClick={() => changeLanguage('en')}
              className={`w-full h-14 justify-start px-6 rounded-2xl text-base font-semibold transition-all ${i18n.language === 'en'
                ? 'border-teal-500 bg-teal-50 text-teal-700'
                : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">🇬🇧</span>
                English
              </div>
            </Button>
            <Button
              variant="outline"
              onClick={() => changeLanguage('km')}
              className={`w-full h-14 justify-start px-6 rounded-2xl text-base font-semibold transition-all ${i18n.language === 'km'
                ? 'border-teal-500 bg-teal-50 text-teal-700'
                : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">🇰🇭</span>
                ខ្មែរ (Khmer)
              </div>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
};