import { Building2, MapPin } from 'lucide-react';

import type { Clinic } from '../../../types';
import { SpecialtyBadges } from '../../common/SpecialtyBadges';

interface ClinicCardProps {
  clinic: Clinic;
  onClick: () => void;
}

export const ClinicCard = ({ clinic, onClick }: ClinicCardProps) => (
  <button
    type="button"
    onClick={onClick}
    className="group w-full text-left rounded-3xl bg-white border border-zinc-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all cursor-pointer active:scale-[0.98]"
  >
    <div className="h-32 w-full relative bg-cover bg-center" style={{ backgroundImage: `url(${clinic.image})` }}>
      <div className={`absolute inset-0 bg-gradient-to-t ${clinic.color} mix-blend-multiply opacity-60`} />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 text-zinc-800 shadow-sm">
        <MapPin size={12} className="text-teal-600" />
        <span className="text-[10px] font-bold">{clinic.distance}</span>
      </div>
    </div>
    <div className="p-4 bg-white relative">
      <div className="absolute -top-8 left-4 w-14 h-14 rounded-2xl bg-white p-1 shadow-md">
        <div className="w-full h-full bg-zinc-50 rounded-xl flex items-center justify-center text-teal-600">
          <Building2 size={24} strokeWidth={1.5} />
        </div>
      </div>
      <div className="pl-[72px] mb-2">
        <h3 className="font-bold text-zinc-900 leading-tight">{clinic.name}</h3>
        <p className="text-xs text-zinc-500 font-medium">{clinic.type}</p>
      </div>
      <div className="pt-2">
        <SpecialtyBadges specialties={clinic.specialties} />
      </div>
    </div>
  </button>
);
