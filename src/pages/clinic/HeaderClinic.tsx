import { logoQlinicOS } from '@/constants/icons'
import { Globe } from 'lucide-react'
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTranslation } from 'react-i18next';

const HeaderClinic = () => {
    const [showLangDialog, setShowLangDialog] = useState(false);

    const { t, i18n } = useTranslation();

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        setShowLangDialog(false);
    };

    return (
        <header className="absolute top-0 left-0 z-40 right-0 bg-primary h-32 pt-10 px-6 rounded-b-[40px] shadow-lg overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-teal-500/20 blur-3xl rounded-full"></div>
            <div className="absolute top-10 -left-10 w-32 h-32 bg-blue-500/10 blur-2xl rounded-full"></div>

            <div className="flex justify-between items-center relative z-10 mt-2">
                <div className="flex items-center gap-3">
                    <div>
                        <p className="text-teal-100 text-[10px] font-bold uppercase tracking-widest mb-0.5">{t('clinicDashboard.facilityPortal')}</p>
                        <h1 className="text-xl font-bold text-white leading-tight">{t('clinicDashboard.title')}</h1>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        aria-label="Change Language"
                        onClick={() => setShowLangDialog(true)}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md border border-white/10 hover:bg-white/20 active:scale-95 transition-all"
                    >
                        <Globe size={22} />
                    </button>

                    <button
                        className="w-10 h-10 overflow-hidden flex items-center rounded-full justify-center"
                    >
                        <img src={logoQlinicOS} alt="QlinicOS Logo" className="w-15 h-15 object-cover" />
                    </button>
                </div>
            </div>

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
    )
}

export default HeaderClinic