import { useNavigate } from 'react-router-dom';

import { INITIAL_RECORDS } from '../../constants/appData';
import { MedicalRecordCard } from '../../components/cards/patient/MedicalRecordCard';

export const RecordScreen = () => {
  const navigate = useNavigate();

  return (
    <main className="px-6 animate-fade-in pb-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">Medical History</h2>
      </div>
      <div className="space-y-3">
        {INITIAL_RECORDS.map((record) => (
          <MedicalRecordCard key={record.id} record={record} onPreview={() => navigate(`/patient/record/${record.id}`)} />
        ))}
      </div>
    </main>
  );
};
