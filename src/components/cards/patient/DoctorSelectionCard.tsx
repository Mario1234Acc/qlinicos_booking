import { Check, User } from 'lucide-react';

import type { Doctor } from '../../../types';

interface DoctorSelectionCardProps {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: (doctor: Doctor) => void;
}

export const DoctorSelectionCard = ({ doctor, isSelected, onSelect }: DoctorSelectionCardProps) => (
  <button
    type="button"
    onClick={() => onSelect(doctor)}
    className={`w-36 flex-shrink-0 p-3 rounded-2xl border-2 flex flex-col items-center text-center cursor-pointer transition-all active:scale-[0.98] relative ${
      isSelected ? 'border-teal-500 bg-teal-50/50 shadow-sm' : 'border-transparent bg-white shadow-sm hover:border-zinc-200'
    }`}
  >
    {isSelected && <span className="absolute top-2 right-2 w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-sm z-10"><Check size={12} strokeWidth={3} /></span>}
    <span className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center text-teal-600 mb-2"><User size={20} /></span>
    <span className="font-bold text-zinc-900 text-sm leading-tight">Dr. {doctor.name}</span>
    <span className="text-[10px] font-medium text-zinc-500 mt-1">{doctor.specialty}</span>
  </button>
);
