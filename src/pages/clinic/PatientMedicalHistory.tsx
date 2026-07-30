import { useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Stethoscope, Syringe, UploadCloud, X, Activity } from 'lucide-react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DUMMY_APPOINTMENTS } from '../../constants/appData';
import type { Section } from '@/types';

const PatientMedicalHistory = () => {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
 
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [previewFile, setPreviewFile] = useState<File | null>(null);

  const rawRecord = DUMMY_APPOINTMENTS.find(p => p.id === Number(appointmentId)) || DUMMY_APPOINTMENTS[0];
  
  if (!rawRecord) return <Navigate to="/clinic/dashboard" replace />;

  const sections: Section[] = [
    { 
      title: t('patientMedicalHistory.sections.clinicalNotes'), 
      icon: FileText, 
      content: rawRecord.clinicalNotes || t('patientMedicalHistory.sections.noClinicalNotes')
    },
    { 
      title: t('patientMedicalHistory.sections.diagnosis'), 
      icon: Stethoscope, 
      content: rawRecord.diagnosis || t('patientMedicalHistory.sections.noDiagnosis') 
    },
    { 
      title: t('patientMedicalHistory.sections.vitalSigns'), 
      icon: Activity, 
      content: rawRecord.vitalSigns && rawRecord.vitalSigns.length > 0 
        ? rawRecord.vitalSigns 
        : [t('patientMedicalHistory.sections.noVitalSigns')] 
    },
    { 
      title: t('patientMedicalHistory.sections.physicalExam'), 
      icon: Syringe, 
      content: rawRecord.physicalExam || t('patientMedicalHistory.sections.noPhysicalExam') 
    }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setAttachedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (e: React.MouseEvent, indexToRemove: number) => {
    e.stopPropagation(); 
    setAttachedFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const renderFilePreview = () => {
    if (!previewFile) return null;
    const fileUrl = URL.createObjectURL(previewFile);
    if (previewFile.type.startsWith('image/')) {
      return <img src={fileUrl} alt={previewFile.name} className="w-full h-auto max-h-[60vh] object-contain rounded-xl" />;
    }
    if (previewFile.type === 'application/pdf') {
      return <iframe src={fileUrl} title={previewFile.name} className="w-full h-[60vh] rounded-xl border border-zinc-200" />;
    }
    return (
      <div className="flex flex-col items-center justify-center py-12 text-zinc-500 bg-zinc-50 rounded-xl border border-zinc-100">
        <FileText size={48} className="mb-3 opacity-50" />
        <p className="font-medium text-sm">{t('patientMedicalHistory.previewNotAvailable')}</p>
      </div>
    );
  };

  // Safe fallback for date formatting (Fixes the TypeScript Error)
  const safeDate = rawRecord.date ? new Date(rawRecord.date) : new Date();
  const formattedDate = new Intl.DateTimeFormat(i18n.language === 'km' ? 'km-KH' : 'en-US', { 
    dateStyle: 'medium' 
  }).format(safeDate);

  return (
    <div className="h-full bg-zinc-50 flex flex-col overflow-hidden">
      <main className="flex-grow overflow-y-auto px-6 animate-slide-in-right pb-16 relative">
        <div className="flex items-center gap-3 py-4 -mx-2 mb-2 pt-8">
          <button onClick={() => navigate(-1)} className="p-2 text-zinc-800 hover:bg-white rounded-full active:scale-90 shadow-sm border border-zinc-100 bg-white">
            <ChevronLeft size={20} />
          </button>
          <div>
            <h2 className="text-xl font-bold text-zinc-900 tracking-tight">{t('patientMedicalHistory.title')}</h2>
            <p className="text-xs text-zinc-500">{t('patientMedicalHistory.id')} {rawRecord.id} · {formattedDate}</p>
          </div>
        </div>

        <section className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-5 mb-5">
          <div className='flex items-center justify-between'>
            <h3 className="font-bold text-zinc-900 text-lg">{rawRecord.patientName}</h3>
            <p className="text-xs font-bold bg-green-100 text-green-500 py-1 px-3 rounded-full uppercase tracking-wider mb-1">{rawRecord.status}</p>
          </div>
          <p className="text-sm text-zinc-500 mt-1">{t('patientMedicalHistory.selectCategory')}</p>
        </section>

        <div className="space-y-3">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button 
                key={section.title} 
                type="button" 
                onClick={() => setSelectedSection(section)} 
                className="w-full flex items-center gap-4 text-left p-4 rounded-[24px] bg-white border border-zinc-100 shadow-sm hover:border-teal-200 transition-all active:scale-[0.98]"
              >
                <span className="w-12 h-12 rounded-[18px] bg-slate-50 text-slate-700 flex items-center justify-center"><Icon size={22} /></span>
                <span className="flex-grow">
                  <span className="block font-bold text-zinc-900 text-[15px]">{section.title}</span>
                  <span className="block text-sm text-zinc-500 mt-0.5">{t('patientMedicalHistory.viewDetails')}</span>
                </span>
                <ChevronRight size={20} className="text-zinc-400" />
              </button>
            );
          })}
        </div>

        {/* --- Attach File Section --- */}
        <div className="mt-8 mb-6">
          <h3 className="font-bold text-zinc-900 mb-3 text-lg">{t('patientMedicalHistory.attachmentsLabs')}</h3>
          <div className="relative border-2 border-dashed border-zinc-200 rounded-2xl p-6 bg-white hover:bg-zinc-50 transition-colors flex flex-col items-center justify-center text-center shadow-sm">
            <input type="file" multiple onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            <div className="w-12 h-12 bg-zinc-50 rounded-[18px] shadow-sm flex items-center justify-center mb-3 text-teal-600 border border-zinc-100"><UploadCloud size={24} /></div>
            <p className="font-bold text-zinc-700 text-sm">{t('patientMedicalHistory.tapToUpload')}</p>
            <p className="text-xs text-zinc-500 mt-1">{t('patientMedicalHistory.uploadHint')}</p>
          </div>

          {attachedFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              {attachedFiles.map((file, index) => (
                <div key={`${file.name}-${index}`} onClick={() => setPreviewFile(file)} className="flex items-center justify-between p-3 bg-white border border-zinc-100 rounded-xl shadow-sm cursor-pointer hover:border-teal-200 group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0"><FileText size={16} /></div>
                    <div className="truncate">
                      <p className="text-sm font-bold text-zinc-900 truncate">{file.name}</p>
                      <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button onClick={(e) => removeFile(e, index)} className="p-2 text-zinc-400 hover:text-red-500 z-10"><X size={16} /></button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Dialog open={!!selectedSection} onOpenChange={(open) => !open && setSelectedSection(null)}>
          <DialogContent className="sm:max-w-md rounded-[28px] p-6 bg-white border-zinc-100 shadow-xl max-h-[85vh] overflow-y-auto">
            <DialogHeader><DialogTitle className="text-xl font-bold text-zinc-900">{selectedSection?.title}</DialogTitle></DialogHeader>
            {selectedSection && (
              <div className="mt-2 text-sm text-zinc-700 leading-relaxed">
                {Array.isArray(selectedSection.content) ? (
                  <div className="space-y-3">
                    {selectedSection.content.map((item, index) => <p key={index} className="bg-zinc-50 border border-zinc-100 rounded-xl p-3">{item}</p>)}
                  </div>
                ) : <p className="whitespace-pre-line bg-zinc-50 border border-zinc-100 rounded-xl p-4">{selectedSection.content}</p>}
              </div>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={!!previewFile} onOpenChange={(open) => !open && setPreviewFile(null)}>
          <DialogContent className="sm:max-w-md rounded-[28px] p-6 bg-white border-zinc-100 shadow-xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader className="flex-shrink-0 mb-4"><DialogTitle className="text-xl font-bold text-zinc-900 truncate pr-6">{previewFile?.name}</DialogTitle></DialogHeader>
            <div className="flex-grow overflow-y-auto w-full relative">{renderFilePreview()}</div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default PatientMedicalHistory;