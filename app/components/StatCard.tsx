import type { Stat } from '@/app/types';

interface StatCardProps {
  stat: Stat;
}

export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="text-center lg:text-left">
      <p className="font-heading text-4xl sm:text-5xl font-bold text-forsythia tracking-tight">
        {stat.value}
      </p>
      <p className="font-heading text-sm font-semibold text-white mt-2 tracking-tight">
        {stat.label}
      </p>
      <p className="font-body text-xs text-white/50 mt-1">
        {stat.descriptor}
      </p>
    </div>
  );
}
