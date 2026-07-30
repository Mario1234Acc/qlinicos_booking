import { useState } from 'react';
import { AlertOctagon, Bell, Calendar, CheckCircle2, ChevronDown, DoorOpen, Globe, Home, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { CLINICS, DOCTORS, SERVICES } from '../../constants/appData';
import { ClinicHome } from './ClinicHome';
import { ClinicProfile } from './ClinicProfile';
import type { Appointment, Clinic, Doctor } from '../../types';
import { ClinicAppointment } from './ClinicAppointment';
import { useTranslation } from 'react-i18next';
import { logoQlinicOS } from '@/constants/icons';

interface ClinicDashboardScreenProps {
  activeTab: 'Home' | 'Appointment' | 'Profile';
  appointments: Appointment[];
  updateAppointment: (id: number, updates: Partial<Appointment>) => void;
}

export const ClinicDashboardScreen = ({ activeTab, appointments, updateAppointment }: ClinicDashboardScreenProps) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'REQUESTS' | 'SCHEDULE'>('REQUESTS');
  const [approveTarget, setApproveTarget] = useState<Appointment | null>(null);
  const [approveForm, setApproveForm] = useState({ room: 'Consultation Room 1', note: '' });
  const [rejectTarget, setRejectTarget] = useState<Appointment | null>(null);
  const [rejectForm, setRejectForm] = useState({ reason: 'Fully Booked', customNote: '' });
  const [showLangDialog, setShowLangDialog] = useState(false);
  const { t, i18n } = useTranslation();

  const [clinicInfo, setClinicInfo] = useState<Clinic>({ ...CLINICS[0] });
  const [services, setServices] = useState<string[]>(() => [...SERVICES]);
  const [doctors, setDoctors] = useState<Doctor[]>(() => [...DOCTORS]);
  const [newService, setNewService] = useState('');
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [doctorForm, setDoctorForm] = useState({ name: '', specialty: '', exp: '' });

  const myClinicAppointments = appointments.filter((appointment) => appointment.clinic.name === CLINICS[0].name);
  const pendingRequests = myClinicAppointments.filter((appointment) => appointment.status === 'Pending');
  const fullSchedule = [...myClinicAppointments].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handleConfirmApprove = () => {
    if (!approveTarget) return;
    updateAppointment(approveTarget.id, {
      status: 'Approved',
      room: approveForm.room,
      clinicNote: approveForm.note,
    });
    setApproveTarget(null);
    setApproveForm({ room: 'Consultation Room 1', note: '' });
  };

  const handleConfirmReject = () => {
    if (!rejectTarget) return;
    const finalReason = rejectForm.reason === 'Other' ? rejectForm.customNote : `${rejectForm.reason}. ${rejectForm.customNote}`;
    updateAppointment(rejectTarget.id, {
      status: 'Cancelled',
      cancelReason: finalReason,
    });
    setRejectTarget(null);
    setRejectForm({ reason: 'Fully Booked', customNote: '' });
  };

  const handleClinicInfoChange = (field: keyof Clinic, value: string) => {
    if (field === 'specialties') {
      setClinicInfo((prev) => ({ ...prev, specialties: value.split(',').map((item) => item.trim()).filter(Boolean) }));
    } else {
      setClinicInfo((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleAddService = () => {
    const trimmed = newService.trim();
    if (!trimmed || services.includes(trimmed)) return;
    setServices((prev) => [...prev, trimmed]);
    setNewService('');
  };

  const handleRemoveService = (service: string) => {
    setServices((prev) => prev.filter((item) => item !== service));
  };

  const handleEditDoctor = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setDoctorForm({ name: doctor.name, specialty: doctor.specialty, exp: doctor.exp });
  };

  const handleSaveDoctor = () => {
    const name = doctorForm.name.trim();
    if (!name || !doctorForm.specialty.trim() || !doctorForm.exp.trim()) return;
    if (editingDoctor) {
      setDoctors((prev) => prev.map((doc) => (doc.id === editingDoctor.id ? { ...doc, ...doctorForm } : doc)));
      setEditingDoctor(null);
      setDoctorForm({ name: '', specialty: '', exp: '' });
      return;
    }

    const nextId = doctors.reduce((maxId, doc) => Math.max(maxId, doc.id), 0) + 1;
    setDoctors((prev) => [...prev, { id: nextId, name, specialty: doctorForm.specialty.trim(), exp: doctorForm.exp.trim() }]);
    setDoctorForm({ name: '', specialty: '', exp: '' });
  };

  const handleRemoveDoctor = (id: number) => {
    setDoctors((prev) => prev.filter((doctor) => doctor.id !== id));
    if (editingDoctor?.id === id) {
      setEditingDoctor(null);
      setDoctorForm({ name: '', specialty: '', exp: '' });
    }
  };

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setShowLangDialog(false);
  };

  return (
    <div className="h-full relative bg-slate-50 flex flex-col font-sans">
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
      </header>

      {activeTab !== 'Profile' && (
        <div className="absolute left-0 right-0 top-38 px-6 -mt-12 z-50 mb-6">
          <div className="flex gap-4">
            <button type="button" onClick={() => navigate('/clinic/appointment')} className="flex-1 text-left bg-white rounded-[24px] p-4 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:border-teal-200 transition-colors active:scale-[0.98]">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-amber-50 rounded-full z-0 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10 flex justify-between items-start mb-1">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center"><Bell size={16} /></div>
                <span className="text-2xl font-black text-slate-800">{pendingRequests.length}</span>
              </div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider relative z-10 mt-1">{t('clinicDashboard.pendingReq')}</p>
            </button>
            <button type="button" onClick={() => navigate('/clinic/appointment')} className="flex-1 text-left bg-white rounded-[24px] p-4 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:border-teal-200 transition-colors active:scale-[0.98]">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-teal-50 rounded-full z-0 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10 flex justify-between items-start mb-1">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center"><Users size={16} /></div>
                <span className="text-2xl font-black text-slate-800">{fullSchedule.length}</span>
              </div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider relative z-10 mt-1">{t('clinicDashboard.totalAppts')}</p>
            </button>
          </div>
        </div>
      )}

      <main className="flex-grow overflow-y-auto animate-fade-in pb-28">
        {activeTab === 'Home' && <ClinicHome />}
        
        {activeTab === 'Appointment' && (
          <ClinicAppointment
            appointments={myClinicAppointments}
            activeView={activeView}
            onSelectView={setActiveView}
            onApprove={setApproveTarget}
            onDecline={setRejectTarget}
            pendingRequestsCount={pendingRequests.length}
          />
        )}

        {activeTab === 'Profile' && (
          <ClinicProfile
            clinicInfo={clinicInfo}
            services={services}
            doctors={doctors}
            newService={newService}
            doctorForm={doctorForm}
            editingDoctor={editingDoctor}
            onClinicFieldChange={handleClinicInfoChange}
            onNewServiceChange={setNewService}
            onAddService={handleAddService}
            onRemoveService={handleRemoveService}
            onEditDoctor={handleEditDoctor}
            onSaveDoctor={handleSaveDoctor}
            onRemoveDoctor={handleRemoveDoctor}
            onDoctorFormChange={(field, value) => setDoctorForm((prev) => ({ ...prev, [field]: value }))}
            onClearEditingDoctor={() => setEditingDoctor(null)}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <div className="absolute bottom-6 left-0 right-0 px-6 z-30">
        <nav className="bg-white absolute mx-5 bottom-0 left-0 right-0 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-full py-3.5 px-6 flex justify-between items-center border border-slate-100">
          {[
            { name: 'Home', icon: Home, path: '/clinic/home' },
            { name: 'Appointment', icon: Calendar, path: '/clinic/appointment' },
            { name: 'Profile', icon: Users, path: '/clinic/profile' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.name;
            return (
              <button
                key={tab.name}
                type="button"
                onClick={() => navigate(tab.path)}
                className={`relative flex flex-col items-center gap-1 transition-all duration-300 p-2 rounded-xl ${isActive ? 'text-teal-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
              >
                <Icon
                  size={24}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={isActive ? 'transform -translate-y-0.5' : ''}
                />
                <span className={`text-[10px] font-medium ${isActive ? 'text-teal-600' : 'text-slate-400'}`}>
                  {t(`clinicDashboard.tabs.${tab.name}`)}
                </span>
              </button>
            );
          })}
        </nav>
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
              className={`w-full h-14 justify-start px-6 rounded-2xl text-base font-semibold transition-all ${
                i18n.language === 'en' 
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
              className={`w-full h-14 justify-start px-6 rounded-2xl text-base font-semibold transition-all ${
                i18n.language === 'km' 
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

      {/* shadcn Dialog Component for Approve */}
      <Dialog open={!!approveTarget} onOpenChange={(open) => !open && setApproveTarget(null)}>
        <DialogContent className="sm:max-w-md rounded-[32px] p-6 bg-white border-zinc-100 shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-zinc-900">{t('clinicDashboard.approveRequestTitle')}</DialogTitle>
          </DialogHeader>

          {approveTarget && (
            <div className="space-y-5 animate-fade-in mt-2">
              <div className="bg-teal-50 p-4 rounded-xl border border-teal-100">
                <p className="text-xs text-teal-800 font-medium mb-1">{t('clinicDashboard.confirmingSchedule')}</p>
                <h4 className="text-lg font-bold text-teal-900">{approveTarget.patientName || 'Demo User'}</h4>
                <p className="text-sm text-teal-700 font-semibold mt-1">{approveTarget.date} @ {approveTarget.time}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-2">{t('clinicDashboard.assignRoom')}</label>
                  <div className="relative">
                    <DoorOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                    <select
                      value={approveForm.room}
                      onChange={(e) => setApproveForm({ ...approveForm, room: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 bg-white outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm font-medium appearance-none"
                    >
                      <option value="Consultation Room 1">{t('clinicDashboard.rooms.room1')}</option>
                      <option value="Consultation Room 2">{t('clinicDashboard.rooms.room2')}</option>
                      <option value="Treatment Room A">{t('clinicDashboard.rooms.treatmentA')}</option>
                      <option value="Lab / Bloodwork">{t('clinicDashboard.rooms.lab')}</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-2">{t('clinicDashboard.patientInstructions')}</label>
                  <textarea
                    value={approveForm.note}
                    onChange={(e) => setApproveForm({ ...approveForm, note: e.target.value })}
                    placeholder={t('clinicDashboard.instructionsPlaceholder')}
                    className="w-full h-24 p-3 rounded-xl border border-zinc-200 bg-white outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setApproveTarget(null)}
                  className="flex-1 h-12 rounded-xl border-zinc-200 text-zinc-700 font-bold hover:bg-zinc-100"
                >
                  {t('common.cancel')}
                </Button>
                <Button
                  onClick={handleConfirmApprove}
                  className="flex-[2] h-12 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={18} /> {t('clinicDashboard.confirmNotify')}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* shadcn Dialog Component for Reject */}
      <Dialog open={!!rejectTarget} onOpenChange={(open) => !open && setRejectTarget(null)}>
        <DialogContent className="sm:max-w-md rounded-[32px] p-6 bg-white border-zinc-100 shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-zinc-900">{t('clinicDashboard.declineRequestTitle')}</DialogTitle>
          </DialogHeader>

          {rejectTarget && (
            <div className="space-y-5 animate-fade-in mt-2">
              <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex gap-3 items-start">
                <AlertOctagon className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-sm text-red-900 font-medium">
                    {t('clinicDashboard.decliningPrefix')} <strong>{rejectTarget.patientName || 'Demo User'}</strong> {t('clinicDashboard.on')} {rejectTarget.date}.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-2">{t('clinicDashboard.declineReason')}</label>
                  <div className="relative">
                    <select
                      value={rejectForm.reason}
                      onChange={(e) => setRejectForm({ ...rejectForm, reason: e.target.value })}
                      className="w-full pl-4 pr-10 py-3 rounded-xl border border-zinc-200 bg-white outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm font-medium appearance-none"
                    >
                      <option value="Fully Booked">{t('clinicDashboard.reasons.fullyBooked')}</option>
                      <option value="Doctor Unavailable">{t('clinicDashboard.reasons.doctorUnavailable')}</option>
                      <option value="Service Not Available">{t('clinicDashboard.reasons.serviceNotAvailable')}</option>
                      <option value="Other">{t('clinicDashboard.reasons.other')}</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-2">
                    {t('clinicDashboard.messageToPatient')} {rejectForm.reason === 'Other' && <span className="text-red-500">*</span>}
                  </label>
                  <textarea
                    value={rejectForm.customNote}
                    onChange={(e) => setRejectForm({ ...rejectForm, customNote: e.target.value })}
                    placeholder={t('clinicDashboard.messagePlaceholder')}
                    className="w-full h-24 p-3 rounded-xl border border-zinc-200 bg-white outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setRejectTarget(null)}
                  className="flex-1 h-12 rounded-xl border-zinc-200 text-zinc-700 font-bold hover:bg-zinc-100"
                >
                  {t('common.back')}
                </Button>
                <Button
                  onClick={handleConfirmReject}
                  disabled={rejectForm.reason === 'Other' && !rejectForm.customNote.trim()}
                  className={`flex-[2] h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${rejectForm.reason === 'Other' && !rejectForm.customNote.trim()
                      ? 'bg-red-200 text-white cursor-not-allowed hover:bg-red-200'
                      : 'bg-red-500 hover:bg-red-600 text-white shadow-md'
                    }`}
                >
                  {t('clinicDashboard.declineBtn')}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};