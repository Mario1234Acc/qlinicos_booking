import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { INITIAL_RECORDS } from '../../constants/appData';
import { MedicalRecordCard } from '../../components/cards/patient/MedicalRecordCard';
import type { MedicalRecord } from '../../types';

export const RecordScreen = () => {
  const [previewSoap, setPreviewSoap] = useState<MedicalRecord | null>(null);

  return (
    <main className="px-6 animate-fade-in pb-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">Medical History</h2>
      </div>

      <div className="space-y-3">
        {INITIAL_RECORDS.map((record) => (
          <MedicalRecordCard key={record.id} record={record} onPreview={setPreviewSoap} />
        ))}
      </div>

      {/* shadcn Dialog Component */}
      <Dialog open={!!previewSoap} onOpenChange={(open) => !open && setPreviewSoap(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl p-6 bg-white border-zinc-100 shadow-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-zinc-900">Clinical Note (SOAP)</DialogTitle>
          </DialogHeader>
          
          {previewSoap && previewSoap.soap ? (
            <div className="space-y-5 text-sm text-zinc-800 mt-2">
              <div className="border-l-2 border-teal-500 pl-3">
                <h4 className="font-bold text-zinc-900 flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded bg-teal-50 text-teal-600 flex items-center justify-center text-xs">S</div>
                  Subjective
                </h4>
                <p className="text-zinc-600 leading-relaxed">{previewSoap.soap.subjective}</p>
              </div>
              <div className="border-l-2 border-blue-500 pl-3">
                <h4 className="font-bold text-zinc-900 flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded bg-blue-50 text-blue-600 flex items-center justify-center text-xs">O</div>
                  Objective
                </h4>
                <p className="text-zinc-600 leading-relaxed">{previewSoap.soap.objective}</p>
              </div>
              <div className="border-l-2 border-amber-500 pl-3">
                <h4 className="font-bold text-zinc-900 flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded bg-amber-50 text-amber-600 flex items-center justify-center text-xs">A</div>
                  Assessment
                </h4>
                <p className="text-zinc-600 leading-relaxed">{previewSoap.soap.assessment}</p>
              </div>
              <div className="border-l-2 border-purple-500 pl-3">
                <h4 className="font-bold text-zinc-900 flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded bg-purple-50 text-purple-600 flex items-center justify-center text-xs">P</div>
                  Plan
                </h4>
                <p className="text-zinc-600 leading-relaxed whitespace-pre-line">{previewSoap.soap.plan}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex justify-between items-center text-xs text-zinc-400">
                <span>Signed by Provider</span>
                <span>{previewSoap.date}</span>
              </div>
            </div>
          ) : (
            <p className="text-zinc-500 text-center py-4">No detailed clinical notes available for this record.</p>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
};
