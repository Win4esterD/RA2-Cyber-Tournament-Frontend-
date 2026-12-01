import { useTranslations } from 'next-intl';
import type { RankTypeEnum } from '@/modules/profile';
import { Link } from '@/i18n/navigation';

type UserMiniCardPropsType = {
  name: string;
  rank: RankTypeEnum;
  link: string;
};

export function UserMiniCard({ name, rank, link }: UserMiniCardPropsType) {
  const initial = name[0].toUpperCase() || '';
  const ranksTranslation = useTranslations('ranks');
  return (
    <div className="flex items-center gap-3 px-2 mb-3">
      <div className="w-9 h-9 rounded-full bg-linear-to-br from-slate-600 to-slate-800 flex items-center justify-center text-sm font-bold">
        {initial}
      </div>
      <div className="min-w-0">
        <Link href={link} className="text-sm font-medium truncate">
          {name}
        </Link>
        <div className="text-[10px] text-slate-500">{ranksTranslation(rank)}</div>
      </div>
    </div>
  );
}
