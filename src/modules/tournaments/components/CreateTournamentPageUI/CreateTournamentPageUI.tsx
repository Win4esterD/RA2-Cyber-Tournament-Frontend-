'use client';
import { CreateTournamentForm } from '@/modules/tournaments/components/CreateTournamentForm/CreateTournamentForm';
import { BackButton } from '@/modules/shared/ui/BackButton/BackButton';
import { IconBadge } from '@/modules/shared/ui/IconBadge/IconBadge';
import { LuTrophy } from 'react-icons/lu';
import { useTranslations } from 'next-intl';
import { useCreateTournamentMutation } from '@/modules/tournaments/hooks/useCreateTournamentMutation';

export function CreateTournamentPageUI() {
  const t = useTranslations('tournaments.createPage');
  const commonT = useTranslations('common');

  const { mutate, isPending } = useCreateTournamentMutation();

  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto">
      <BackButton text={commonT('back')} />
      <div className="flex gap-3 mb-1">
        <IconBadge Icon={<LuTrophy className="w-6 h-6" strokeWidth={2} />} />
        <div>
          <h1 className="text-2xl font-bold">{t('title')}</h1>
          <p className="text-sm text-slate-500">{t('subtitle')}</p>
        </div>
      </div>
      <CreateTournamentForm submitHandler={mutate} isPending={isPending} />
    </div>
  );
}
