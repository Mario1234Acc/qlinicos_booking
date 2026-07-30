import { useState } from 'react';
import { ArrowLeft, Calendar, Edit2, MapPin, Phone, Save, User, X, Activity, FileText, ChevronRight } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { DUMMY_APPOINTMENTS } from '../../constants/appData';

export const PatientDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>(); 
  const initialPatient = DUMMY_APPOINTMENTS.find(p => p.id === Number(id)) || DUMMY_APPOINTMENTS[0];

  const [isEditing, setIsEditing] = useState(false);
  const [patientData, setPatientData] = useState<any>(initialPatient);
  const [formData, setFormData] = useState<any>(initialPatient);

  const calculateAge = (dobString: string) => {
    if (!dobString) return 'N/A';
    const today = new Date();
    const birthDate = new Date(dobString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setPatientData(formData);
    setIsEditing(false);
  };

  if (!patientData) return null;

  return (
    <div className="h-full bg-slate-50 flex flex-col font-sans relative z-30">
      
      <header className="shrink-0 bg-white px-6 pt-12 pb-4 shadow-sm border-b border-slate-100 z-40">
        <div className="flex justify-between items-center">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-slate-900">Patient Details</h1>
          <div className="w-10"></div> 
        </div>
      </header>

      <main className="flex-grow overflow-y-auto px-6 py-6 pb-28 space-y-6 animate-in slide-in-from-bottom-4 fade-in duration-300">
        
        <div className="bg-white rounded-[28px] p-6 shadow-sm border border-slate-100 flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border-2 border-teal-100">
            <User size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{patientData.patientName}</h2>
            <p className="text-sm font-semibold text-slate-500 mt-0.5">ID: {patientData.id}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider rounded-lg">{patientData.gender}</span>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider rounded-lg">{calculateAge(patientData.dob)} Yrs Old</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate(`/clinic/patient-medical-history/${patientData.id}`)} 
          className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-[24px] p-4 flex items-center justify-between shadow-md transition-all active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><FileText size={18} className="text-white" /></div>
            <div className="text-left">
              <p className="font-bold text-[15px]">Medical Records</p>
              <p className="text-xs text-slate-300">View notes, lab results, and history</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-slate-400" />
        </button>

        <div className="bg-white rounded-[28px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><Activity size={18} className="text-teal-600" />Personal Information</h3>
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="text-sm font-bold text-teal-600 flex items-center gap-1.5 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-xl transition-colors"><Edit2 size={14} /> Edit</button>
            ) : (
              <button onClick={() => { setFormData(patientData); setIsEditing(false); }} className="text-sm font-bold text-rose-500 flex items-center gap-1.5 hover:text-rose-600 bg-rose-50 px-3 py-1.5 rounded-xl transition-colors"><X size={14} /> Cancel</button>
            )}
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"><User size={14} /> Full Name</label>
              {isEditing ? <input type="text" name="patientName" value={formData.patientName} onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 transition-all" /> : <p className="text-sm font-semibold text-slate-900 bg-slate-50 px-4 py-3 rounded-2xl border border-transparent">{patientData.patientName}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"><Calendar size={14} /> Date of Birth</label>
                {isEditing ? <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 transition-all" /> : <p className="text-sm font-semibold text-slate-900 bg-slate-50 px-4 py-3 rounded-2xl border border-transparent">{patientData.dob}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"><User size={14} /> Gender</label>
                {isEditing ? (
                  <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 appearance-none transition-all">
                    <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
                  </select>
                ) : <p className="text-sm font-semibold text-slate-900 bg-slate-50 px-4 py-3 rounded-2xl border border-transparent">{patientData.gender}</p>}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"><Phone size={14} /> Phone Number</label>
              {isEditing ? <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 transition-all" /> : <p className="text-sm font-semibold text-slate-900 bg-slate-50 px-4 py-3 rounded-2xl border border-transparent">{patientData.phoneNumber}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"><MapPin size={14} /> Address</label>
              {isEditing ? <textarea name="address" value={formData.address} onChange={handleInputChange} rows={3} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 resize-none transition-all" /> : <p className="text-sm font-semibold text-slate-900 bg-slate-50 px-4 py-3 rounded-2xl border border-transparent leading-relaxed">{patientData.address}</p>}
            </div>
          </div>
          {isEditing && (
            <div className="p-4 bg-slate-50 border-t border-slate-100 animate-in slide-in-from-bottom-2 fade-in duration-200">
              <Button onClick={handleSave} className="w-full h-12 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 text-base active:scale-[0.98] transition-all"><Save size={18} /> Save Changes</Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientDetail;