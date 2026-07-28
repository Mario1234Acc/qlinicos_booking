import { useState, useRef } from 'react';
import { Plus, Pencil, Trash2, MapPin, ChevronDown, ChevronRight, Globe, Building2, Stethoscope, Users } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTranslation } from 'react-i18next';
import type { Clinic, Doctor } from '../../types';

const PROVINCES = ['Phnom Penh', 'Siem Reap', 'Battambang', 'Kampot', 'Sihanoukville', 'Kandal'];

interface ClinicProfileProps {
    clinicInfo: Clinic;
    services: string[];
    doctors: Doctor[];
    newService: string;
    doctorForm: { name: string; specialty: string; exp: string };
    editingDoctor: Doctor | null;
    onClinicFieldChange: (field: keyof Clinic, value: string) => void;
    onNewServiceChange: (value: string) => void;
    onAddService: () => void;
    onRemoveService: (service: string) => void;
    onEditDoctor: (doctor: Doctor) => void;
    onSaveDoctor: () => void;
    onRemoveDoctor: (id: number) => void;
    onDoctorFormChange: (field: 'name' | 'specialty' | 'exp', value: string) => void;
    onClearEditingDoctor?: () => void;
}

export const ClinicProfile = ({
    clinicInfo,
    services,
    doctors,
    newService,
    doctorForm,
    editingDoctor,
    onClinicFieldChange,
    onNewServiceChange,
    onAddService,
    onRemoveService,
    onEditDoctor,
    onSaveDoctor,
    onRemoveDoctor,
    onDoctorFormChange,
    onClearEditingDoctor,
}: ClinicProfileProps) => {
    const { t, i18n } = useTranslation();
    const [serviceToRemove, setServiceToRemove] = useState<string | null>(null);
    const [doctorToRemove, setDoctorToRemove] = useState<Doctor | null>(null);
    const [showDoctorModal, setShowDoctorModal] = useState(false);
    
    // State to manage collapsible sections (all collapsed by default to save space)
    const [expandedSections, setExpandedSections] = useState({
        general: false,
        services: false,
        doctors: false,
        preferences: false
    });

    const profileInputRef = useRef<HTMLInputElement | null>(null);
    const coverInputRef = useRef<HTMLInputElement | null>(null);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'km' : 'en';
        i18n.changeLanguage(newLang);
    };

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const handleFileSelect = (field: keyof Clinic) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            onClinicFieldChange(field, result);
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="px-6 space-y-4 pb-12">

            {/* Profile & Cover Images */}
            <div className="grid gap-2 mb-6">
                <input ref={profileInputRef} type="file" accept="image/*" onChange={handleFileSelect('image')} className="hidden" />
                <input ref={coverInputRef} type="file" accept="image/*" onChange={handleFileSelect('coverImage' as keyof Clinic)} className="hidden" />
                {clinicInfo.coverImage && (
                    <div className="relative w-full h-36 rounded-[24px] overflow-hidden mb-2 bg-slate-100">
                        <img src={clinicInfo.coverImage} alt="cover" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => coverInputRef.current?.click()} className="absolute right-3 top-3 bg-white/80 p-2 rounded-full shadow hover:bg-white transition-colors">
                            <Pencil size={14} />
                        </button>
                    </div>
                )}
                <div className="flex justify-end items-center gap-4">
                    {clinicInfo.image && (
                        <div className="relative w-16 h-16 rounded-2xl">
                            <img src={clinicInfo.image} alt="profile" className="w-full h-full object-cover rounded-2xl" />
                            <button type="button" onClick={() => profileInputRef.current?.click()} className="absolute right-0 bottom-0 -translate-y-1/3 translate-x-1/3 bg-white p-1.5 rounded-full shadow hover:bg-slate-50 transition-colors">
                                <Pencil size={12} />
                            </button>
                        </div>
                    )}
                </div>
                <p className="text-xs text-slate-500 text-end pr-4 font-medium">{t('clinicProfile.profile', 'Profile')}</p>
            </div>

            {/* 1. General Info Collapsible Card */}
            <div className="bg-white border border-zinc-100 rounded-[28px] shadow-sm overflow-hidden transition-all">
                <div 
                    onClick={() => toggleSection('general')}
                    className="w-full flex items-center gap-4 text-left p-4 cursor-pointer hover:bg-slate-50 active:bg-slate-100 transition-colors"
                >
                    <span className="w-12 h-12 shrink-0 rounded-[18px] bg-slate-50 text-slate-700 flex items-center justify-center">
                        <Building2 size={22} />
                    </span>
                    <span className="flex-grow">
                        <span className="block font-bold text-zinc-900 text-[15px]">{t('clinicProfile.generalInfo', 'General Information')}</span>
                        <span className="block text-sm text-zinc-500 mt-0.5">{t('common.viewDetails', 'View details')}</span>
                    </span>
                    <ChevronRight size={20} className={`text-zinc-400 transition-transform duration-300 ${expandedSections.general ? 'rotate-90' : ''}`} />
                </div>

                {expandedSections.general && (
                    <div className="p-5 border-t border-zinc-100 bg-white animate-in fade-in duration-200 grid gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{t('clinicProfile.clinicName', 'Clinic Name')}</label>
                            <input
                                value={clinicInfo.name}
                                onChange={(e) => onClinicFieldChange('name', e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{t('clinicProfile.type', 'Type')}</label>
                            <input
                                value={clinicInfo.type}
                                onChange={(e) => onClinicFieldChange('type', e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                {t('clinicProfile.address', 'Address')}
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                                <select
                                    className="w-full pl-10 pr-4 py-3.5 rounded-2xl border border-zinc-200 bg-slate-50 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm font-medium appearance-none cursor-pointer"
                                >
                                    {PROVINCES.map((province) => (
                                        <option key={province} value={province}>
                                            {province}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{t('clinicProfile.specialties', 'Specialties')}</label>
                            <input
                                value={clinicInfo.specialties.join(', ')}
                                onChange={(e) => onClinicFieldChange('specialties', e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* 2. Services Collapsible Card */}
            <div className="bg-white border border-zinc-100 rounded-[28px] shadow-sm overflow-hidden transition-all">
                <div 
                    onClick={() => toggleSection('services')}
                    className="w-full flex items-center gap-4 text-left p-4 cursor-pointer hover:bg-slate-50 active:bg-slate-100 transition-colors"
                >
                    <span className="w-12 h-12 shrink-0 rounded-[18px] bg-slate-50 text-slate-700 flex items-center justify-center">
                        <Stethoscope size={22} />
                    </span>
                    <span className="flex-grow">
                        <span className="block font-bold text-zinc-900 text-[15px]">{t('clinicProfile.manageServices', 'Manage Services')}</span>
                        <span className="block text-sm text-zinc-500 mt-0.5">{t('common.viewDetails', 'View details')}</span>
                    </span>
                    <ChevronRight size={20} className={`text-zinc-400 transition-transform duration-300 ${expandedSections.services ? 'rotate-90' : ''}`} />
                </div>

                {expandedSections.services && (
                    <div className="p-5 border-t border-zinc-100 bg-white animate-in fade-in duration-200">
                        <div className="flex gap-3 mb-5">
                            <input
                                value={newService}
                                onChange={(e) => onNewServiceChange(e.target.value)}
                                placeholder={t('clinicProfile.addNewService', 'Add new service')}
                                className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                            <button
                                type="button"
                                onClick={onAddService}
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 px-4 py-3 text-sm font-bold text-white hover:bg-teal-700 transition active:scale-95 shrink-0"
                            >
                                <Plus size={16} /> <span className="hidden sm:inline">{t('common.add', 'Add')}</span>
                            </button>
                        </div>

                        <div className="grid gap-3">
                            {services.map((service) => (
                                <div key={service} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                                    <span className="text-sm text-slate-700 font-medium">{service}</span>
                                    <button type="button" onClick={() => setServiceToRemove(service)} className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 p-1.5 rounded-lg transition-colors flex items-center gap-1 text-sm font-semibold shrink-0">
                                        <Trash2 size={14} /> <span className="hidden sm:inline">{t('common.remove', 'Remove')}</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* 3. Doctors Collapsible Card */}
            <div className="bg-white border border-zinc-100 rounded-[28px] shadow-sm overflow-hidden transition-all">
                <div 
                    onClick={() => toggleSection('doctors')}
                    className="w-full flex items-center gap-4 text-left p-4 cursor-pointer hover:bg-slate-50 active:bg-slate-100 transition-colors"
                >
                    <span className="w-12 h-12 shrink-0 rounded-[18px] bg-slate-50 text-slate-700 flex items-center justify-center">
                        <Users size={22} />
                    </span>
                    <span className="flex-grow">
                        <span className="block font-bold text-zinc-900 text-[15px]">{t('clinicProfile.manageStaff', 'Manage Staff')}</span>
                        <span className="block text-sm text-zinc-500 mt-0.5">{t('common.viewDetails', 'View details')}</span>
                    </span>
                    <ChevronRight size={20} className={`text-zinc-400 transition-transform duration-300 ${expandedSections.doctors ? 'rotate-90' : ''}`} />
                </div>

                {expandedSections.doctors && (
                    <div className="p-5 border-t border-zinc-100 bg-white animate-in fade-in duration-200">
                        <div className="flex justify-end mb-4">
                            <button 
                                type="button" 
                                onClick={() => { 
                                    onDoctorFormChange('name', ''); 
                                    onDoctorFormChange('specialty', ''); 
                                    onDoctorFormChange('exp', ''); 
                                    onClearEditingDoctor?.(); 
                                    setShowDoctorModal(true); 
                                }} 
                                className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-700 transition active:scale-95"
                            >
                                <Plus size={16} /> {t('clinicProfile.addStaff', 'Add Staff')}
                            </button>
                        </div>
                        <div className="space-y-3">
                            {doctors.map((doctor) => (
                                <div key={doctor.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                                    <div className="min-w-0">
                                        <p className="font-bold text-slate-900 truncate">Dr. {doctor.name}</p>
                                        <p className="text-xs text-slate-500 truncate mt-0.5">{doctor.specialty} • {doctor.exp}</p>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <button type="button" onClick={() => { onEditDoctor(doctor); setShowDoctorModal(true); }} className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-white shadow-sm transition flex items-center justify-center">
                                            <Pencil size={14} />
                                        </button>
                                        <button type="button" onClick={() => setDoctorToRemove(doctor)} className="rounded-xl border border-rose-200 p-2 text-rose-600 hover:bg-rose-50 shadow-sm transition flex items-center justify-center">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* 4. Preferences Collapsible Card */}
            <div className="bg-white border border-zinc-100 rounded-[28px] shadow-sm overflow-hidden transition-all">
                <div 
                    onClick={() => toggleSection('preferences')}
                    className="w-full flex items-center gap-4 text-left p-4 cursor-pointer hover:bg-slate-50 active:bg-slate-100 transition-colors"
                >
                    <span className="w-12 h-12 shrink-0 rounded-[18px] bg-slate-50 text-slate-700 flex items-center justify-center">
                        <Globe size={22} />
                    </span>
                    <span className="flex-grow">
                        <span className="block font-bold text-zinc-900 text-[15px]">{t('common.preferences', 'Preferences')}</span>
                        <span className="block text-sm text-zinc-500 mt-0.5">{t('common.language', 'Language')}</span>
                    </span>
                    <ChevronRight size={20} className={`text-zinc-400 transition-transform duration-300 ${expandedSections.preferences ? 'rotate-90' : ''}`} />
                </div>
                
                {expandedSections.preferences && (
                    <div className="p-5 border-t border-zinc-100 bg-white animate-in fade-in duration-200">
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-100 transition shadow-sm active:scale-95"
                        >
                            <Globe size={18} className="text-teal-600" />
                            {i18n.language === 'en' ? 'ប្តូរទៅភាសាខ្មែរ (Switch to Khmer)' : 'Switch to English'}
                        </button>
                    </div>
                )}
            </div>

            {/* --- Modals --- */}
            
            {/* Remove Service Dialog */}
            <Dialog open={!!serviceToRemove} onOpenChange={(open) => !open && setServiceToRemove(null)}>
                <DialogContent className="sm:max-w-md rounded-[24px] p-6 bg-white border-zinc-100 shadow-xl">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold text-zinc-900">{t('clinicProfile.removeServiceTitle', 'Remove Service')}</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm text-zinc-600 mt-2">
                        {t('clinicProfile.removeConfirmPrefix', 'Are you sure you want to remove')} <strong>{serviceToRemove}</strong> {t('clinicProfile.removeServiceSuffix', 'from services? This action cannot be undone.')}
                    </p>
                    <div className="flex gap-3 mt-5">
                        <Button variant="outline" onClick={() => setServiceToRemove(null)} className="flex-1 rounded-xl h-11 border-zinc-200 font-bold text-zinc-700 hover:bg-zinc-50">{t('common.cancel', 'Cancel')}</Button>
                        <Button onClick={() => { if (serviceToRemove) onRemoveService(serviceToRemove); setServiceToRemove(null); }} className="flex-1 bg-rose-500 hover:bg-rose-600 rounded-xl h-11 font-bold text-white shadow-sm">{t('common.remove', 'Remove')}</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Confirm remove doctor dialog */}
            <Dialog open={!!doctorToRemove} onOpenChange={(open) => !open && setDoctorToRemove(null)}>
                <DialogContent className="sm:max-w-md rounded-[24px] p-6 bg-white border-zinc-100 shadow-xl">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold text-zinc-900">{t('clinicProfile.removeStaffTitle', 'Remove Staff')}</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm text-zinc-600 mt-2">
                        {t('clinicProfile.removeConfirmPrefix', 'Are you sure you want to remove')} <strong>{doctorToRemove?.name}</strong> {t('clinicProfile.removeStaffSuffix', 'from staff? This action cannot be undone.')}
                    </p>
                    <div className="flex gap-3 mt-5">
                        <Button variant="outline" onClick={() => setDoctorToRemove(null)} className="flex-1 rounded-xl h-11 border-zinc-200 font-bold text-zinc-700 hover:bg-zinc-50">{t('common.cancel', 'Cancel')}</Button>
                        <Button onClick={() => { if (doctorToRemove) onRemoveDoctor(doctorToRemove.id); setDoctorToRemove(null); }} className="flex-1 bg-rose-500 hover:bg-rose-600 rounded-xl h-11 font-bold text-white shadow-sm">{t('common.remove', 'Remove')}</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Doctor Add/Edit Modal */}
            <Dialog open={showDoctorModal} onOpenChange={(open) => !open && (setShowDoctorModal(false), onClearEditingDoctor?.())}>
                <DialogContent className="sm:max-w-md rounded-[28px] p-6 bg-white border-zinc-100 shadow-xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-zinc-900">
                            {editingDoctor ? t('clinicProfile.editStaff', 'Edit Staff') : t('clinicProfile.addStaff', 'Add Staff')}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="grid gap-4 mt-3">
                        <div>
                            <label className="block text-sm font-semibold text-zinc-700 mb-1.5">{t('common.name', 'Name')}</label>
                            <input
                                value={doctorForm.name}
                                onChange={(e) => onDoctorFormChange('name', e.target.value)}
                                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-zinc-700 mb-1.5">{t('common.specialty', 'Specialty')}</label>
                            <input
                                value={doctorForm.specialty}
                                onChange={(e) => onDoctorFormChange('specialty', e.target.value)}
                                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-zinc-700 mb-1.5">{t('common.experience', 'Experience')}</label>
                            <input
                                value={doctorForm.exp}
                                onChange={(e) => onDoctorFormChange('exp', e.target.value)}
                                placeholder={t('clinicProfile.expPlaceholder', 'e.g., 10 Yrs')}
                                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>
                        <div className="flex gap-3 pt-3">
                            <Button variant="outline" onClick={() => { setShowDoctorModal(false); onClearEditingDoctor?.(); }} className="flex-1 rounded-xl h-12 border-zinc-200 font-bold text-zinc-700 hover:bg-zinc-50">
                                {t('common.cancel', 'Cancel')}
                            </Button>
                            <Button onClick={() => { onSaveDoctor(); setShowDoctorModal(false); onClearEditingDoctor?.(); }} className="flex-1 bg-teal-600 hover:bg-teal-700 rounded-xl h-12 font-bold text-white shadow-sm">
                                {editingDoctor ? t('common.save', 'Save') : t('common.add', 'Add')}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};