import { useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, UploadCloud, X } from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { getDetailSections, INITIAL_RECORDS } from '../../constants/appData';
import type { DetailSection } from '@/types';

const PatientMedicalHistory = () => {
  const navigate = useNavigate();
  
  // You can use this ID later to fetch the real data from your backend
  const { appointmentId } = useParams<{ appointmentId: string }>();
  
  // DUMMY DATA: Hardcoding the first record for the UI prototype
  const record = INITIAL_RECORDS[0];
  
  const [selectedSection, setSelectedSection] = useState<DetailSection | null>(null);
  
  // State for attached files and previewing
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [previewFile, setPreviewFile] = useState<File | null>(null);

  if (!record) return <Navigate to="/clinic/dashboard" replace />;
  const sections = getDetailSections(record);

  // File handling functions
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setAttachedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (e: React.MouseEvent, indexToRemove: number) => {
    e.stopPropagation(); // Prevent opening the preview when clicking the delete button
    setAttachedFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  // Helper to render file preview securely using object URLs
  const renderFilePreview = () => {
    if (!previewFile) return null;
    
    const fileUrl = URL.createObjectURL(previewFile);

    if (previewFile.type.startsWith('image/')) {
      return (
        <img 
          src={fileUrl} 
          alt={previewFile.name} 
          className="w-full h-auto max-h-[60vh] object-contain rounded-xl"
        />
      );
    }

    if (previewFile.type === 'application/pdf') {
      return (
        <iframe 
          src={fileUrl} 
          title={previewFile.name} 
          className="w-full h-[60vh] rounded-xl border border-zinc-200"
        />
      );
    }

    return (
      <div className="flex flex-col items-center justify-center py-12 text-zinc-500 bg-zinc-50 rounded-xl border border-zinc-100">
        <FileText size={48} className="mb-3 opacity-50" />
        <p className="font-medium text-sm">Preview not available for this file type.</p>
        <p className="text-xs mt-1">({previewFile.type || 'Unknown format'})</p>
      </div>
    );
  };

  return (
    <div className="h-full bg-zinc-50 flex flex-col overflow-hidden">
    <main className="flex-grow overflow-y-auto px-6 animate-slide-in-right pb-16 relative">
      <div className="flex items-center gap-3 py-4 -mx-2 mb-2 pt-8">
        <button 
          type="button" 
          onClick={() => navigate('/clinic/dashboard')} 
          aria-label="Back to dashboard" 
          className="p-2 text-zinc-800 hover:bg-white rounded-full transition-all active:scale-90 shadow-sm border border-zinc-100 bg-white"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-zinc-900 tracking-tight">Patient File</h2>
          <p className="text-xs text-zinc-500">ID: {appointmentId} · {record.date}</p>
        </div>
      </div>

      <section className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-5 mb-5">
        <div className='flex items-center justify-between'>
          <h3 className="font-bold text-zinc-900 text-lg">{record.patient}</h3>
          <p className="text-xs font-bold bg-green-100 text-green-500 py-1 px-3 rounded-full uppercase tracking-wider mb-1">
            {record.status}
          </p>
        </div>
        <p className="text-sm text-zinc-500 mt-1">Select a category to view medical records.</p>
      </section>

      <div className="space-y-3">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button 
              key={section.title} 
              type="button" 
              onClick={() => setSelectedSection(section)} 
              className="w-full flex items-center gap-4 text-left p-4 rounded-2xl bg-white border border-zinc-100 shadow-sm hover:border-teal-200 hover:shadow-md transition-all active:scale-[0.98]"
            >
              <span className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Icon size={19} />
              </span>
              <span className="flex-grow">
                <span className="block font-bold text-zinc-900 text-sm">{section.title}</span>
                <span className="block text-xs text-zinc-500 mt-0.5">View details</span>
              </span>
              <ChevronRight size={18} className="text-zinc-400" />
            </button>
          );
        })}
      </div>

      {/* --- Attach File Section --- */}
      <div className="mt-8 mb-6">
        <h3 className="font-bold text-zinc-900 mb-3 text-lg">Attachments & Labs</h3>

        {/* Upload Zone */}
        <div className="relative border-2 border-dashed border-zinc-200 rounded-2xl p-6 bg-white hover:bg-zinc-50 transition-colors flex flex-col items-center justify-center text-center shadow-sm">
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            title="Attach files"
          />
          <div className="w-12 h-12 bg-zinc-50 rounded-full shadow-sm flex items-center justify-center mb-3 text-teal-600 border border-zinc-100">
            <UploadCloud size={24} />
          </div>
          <p className="font-bold text-zinc-700 text-sm">Tap to upload files</p>
          <p className="text-xs text-zinc-500 mt-1">PDF, JPG, PNG up to 10MB</p>
        </div>

        {/* List of Attached Files */}
        {attachedFiles.length > 0 && (
          <div className="mt-4 space-y-2">
            {attachedFiles.map((file, index) => (
              <div 
                key={`${file.name}-${index}`} 
                onClick={() => setPreviewFile(file)}
                className="flex items-center justify-between p-3 bg-white border border-zinc-100 rounded-xl shadow-sm cursor-pointer hover:border-teal-200 hover:shadow-md transition-all active:scale-[0.98] group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors">
                    <FileText size={16} />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-bold text-zinc-900 truncate">{file.name}</p>
                    <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button
                  onClick={(e) => removeFile(e, index)}
                  className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors flex-shrink-0 z-10"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* --- Section Details Dialog --- */}
      <Dialog open={!!selectedSection} onOpenChange={(open) => !open && setSelectedSection(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl p-6 bg-white border-zinc-100 shadow-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-zinc-900">{selectedSection?.title}</DialogTitle>
          </DialogHeader>
          {selectedSection && (
            <div className="mt-2 text-sm text-zinc-700 leading-relaxed">
              {Array.isArray(selectedSection.content) ? (
                <div className="space-y-3">
                  {selectedSection.content.map((item, index) => (
                    <p key={`${selectedSection.title}-${index}`} className="bg-zinc-50 border border-zinc-100 rounded-xl p-3 whitespace-pre-line">
                      {item}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="whitespace-pre-line">{selectedSection.content}</p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* --- File Preview Dialog --- */}
      <Dialog open={!!previewFile} onOpenChange={(open) => !open && setPreviewFile(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl p-6 bg-white border-zinc-100 shadow-xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader className="flex-shrink-0 mb-4">
            <DialogTitle className="text-xl font-bold text-zinc-900 truncate pr-6">
              {previewFile?.name}
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex-grow overflow-y-auto w-full relative">
            {renderFilePreview()}
          </div>
        </DialogContent>
      </Dialog>
      
    </main>
    </div>
  );
};

export default PatientMedicalHistory;