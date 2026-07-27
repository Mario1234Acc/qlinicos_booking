import { Eye, Share2 } from 'lucide-react';

import type { MedicalRecord } from '../../../types';

interface MedicalRecordCardProps {
  record: MedicalRecord;
  onPreview: (record: MedicalRecord) => void;
  onShare?: (record: MedicalRecord) => void;
}

export const MedicalRecordCard = ({ record, onPreview, onShare }: MedicalRecordCardProps) => (
  <article className="p-4 rounded-2xl bg-white border border-zinc-100 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
    <div>
      <h3 className="font-bold text-zinc-900 text-sm mb-0.5">{record.clinic}</h3>
      <p className="text-[11px] text-zinc-500 font-medium flex items-center gap-1.5">
        <span className="text-teal-600 font-bold">{record.date}</span> • {record.status}
      </p>
    </div>
    <div className="flex gap-2">
      <button type="button" onClick={() => onPreview(record)} aria-label={`Preview ${record.clinic} record`} className="w-9 h-9 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center hover:bg-teal-100 transition-colors active:scale-90">
        <Eye size={16} />
      </button>
      <button type="button" onClick={() => onShare?.(record)} aria-label={`Share ${record.clinic} record`} className="w-9 h-9 rounded-full bg-zinc-50 text-zinc-600 flex items-center justify-center hover:bg-zinc-100 transition-colors active:scale-90 border border-zinc-100">
        <Share2 size={16} />
      </button>
    </div>
  </article>
);
