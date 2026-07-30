import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, UploadCloud, FileText, X, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from "@/components/ui/button";
import { INITIAL_RECORDS } from '../../constants/appData';
import { MedicalRecordCard } from '../../components/cards/patient/MedicalRecordCard';

export const RecordScreen = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState({ hospitalName: '', date: '' });
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setAttachedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (indexToRemove: number) => {
    setAttachedFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSaveRecord = () => {
    // Here you would typically send this data to your backend
    console.log("Saving record:", { ...formData, files: attachedFiles });
    
    setFormData({ hospitalName: '', date: '' });
    setAttachedFiles([]);
    setIsAddModalOpen(false);
  };

  return (
    <main className="px-6 min-h-screen animate-fade-in pb-24 relative">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between mb-6 pt-2">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">
          {t('recordScreen.title')}
        </h2>
      </div>

      {/* Record List */}
      <div className="space-y-3">
        {INITIAL_RECORDS.map((record) => (
          <MedicalRecordCard 
            key={record.id} 
            record={record} 
            onPreview={() => navigate(`/patient/record/${record.id}`)} 
          />
        ))}
      </div>

      {/* --- Add New Record Dialog --- */}
      <Dialog open={isAddModalOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddModalOpen(false);
        }
      }}>
        <DialogContent className="sm:max-w-md rounded-[28px] p-6 bg-white border-zinc-100 shadow-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="mb-2">
            <DialogTitle className="text-xl font-bold text-zinc-900">
              {t('recordScreen.addRecordTitle')}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-5 mt-2">
            {/* Hospital Name Input */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                {t('recordScreen.hospitalNameLabel')}
              </label>
              <input
                type="text"
                value={formData.hospitalName}
                onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                placeholder={t('recordScreen.hospitalNamePlaceholder')}
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
              />
            </div>

            {/* Date Input */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                {t('recordScreen.dateOfVisitLabel')}
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm font-medium outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
              />
            </div>

            {/* File Upload Zone */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                {t('recordScreen.uploadDocumentsLabel')}
              </label>
              <div className="relative border-2 border-dashed border-zinc-200 rounded-2xl p-6 bg-white hover:bg-zinc-50 transition-colors flex flex-col items-center justify-center text-center shadow-sm">
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  title={t('recordScreen.uploadDocumentsLabel')}
                />
                <div className="w-12 h-12 bg-zinc-50 rounded-[18px] shadow-sm flex items-center justify-center mb-3 text-teal-600 border border-zinc-100">
                  <UploadCloud size={24} />
                </div>
                <p className="font-bold text-zinc-700 text-sm">{t('recordScreen.tapToUpload')}</p>
                <p className="text-xs text-zinc-500 mt-1">{t('recordScreen.uploadHint')}</p>
              </div>

              {/* List of Attached Files */}
              {attachedFiles.length > 0 && (
                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto pr-1">
                  {attachedFiles.map((file, index) => (
                    <div 
                      key={`${file.name}-${index}`} 
                      className="flex items-center justify-between p-3 bg-white border border-zinc-100 rounded-xl shadow-sm"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
                          <FileText size={16} />
                        </div>
                        <div className="truncate">
                          <p className="text-sm font-bold text-zinc-900 truncate">{file.name}</p>
                          <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors flex-shrink-0"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-zinc-100">
              <Button 
                variant="outline" 
                onClick={() => setIsAddModalOpen(false)} 
                className="flex-1 rounded-2xl h-12 border-zinc-200 font-bold text-zinc-700 hover:bg-zinc-50"
              >
                {t('common.cancel')}
              </Button>
              <Button 
                onClick={handleSaveRecord}
                disabled={!formData.hospitalName || !formData.date}
                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl h-12 font-bold shadow-md shadow-teal-600/20 disabled:opacity-50 disabled:shadow-none transition-all flex items-center gap-2"
              >
                <CheckCircle2 size={18} /> {t('recordScreen.saveRecord')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <button 
        type="button"
        onClick={() => setIsAddModalOpen(true)}
        className="w-14 h-14 absolute right-8 bottom-50 rounded-full bg-teal-600 text-white flex items-center justify-center hover:bg-teal-700 transition-colors active:scale-95 shadow-md shadow-teal-600/20"
      >
        <Plus size={20} />
      </button>
    </main>
  );
};