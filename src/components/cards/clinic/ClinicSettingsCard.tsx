import type { ReactNode } from 'react';

interface ClinicSettingsCardProps {
  children: ReactNode;
  className?: string;
}

export const ClinicSettingsCard = ({ children, className = '' }: ClinicSettingsCardProps) => (
  <section className={`bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm ${className}`}>{children}</section>
);
