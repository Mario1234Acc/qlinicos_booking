import type { Clinic } from '../../types';
import { ClinicOverviewCard } from '../../components/cards/clinic/ClinicOverviewCard';

interface ClinicHomeProps {
  clinicInfo: Clinic;
}

export const ClinicHome = ({ clinicInfo }: ClinicHomeProps) => {
  return (
    <div className="px-6 space-y-6">
      <ClinicOverviewCard clinic={clinicInfo} />
    </div>
  );
};
