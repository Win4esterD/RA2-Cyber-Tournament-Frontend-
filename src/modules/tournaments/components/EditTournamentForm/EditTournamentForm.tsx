import { Input } from '@/modules/shared/ui/Input/Input';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { TextArea } from '@/modules/shared/ui/TextArea/TextArea';
import { useEditTournamentSchema } from '@/modules/tournaments/schemas/useEditTournamentSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import type { EditTournamentSchemaType } from '@/modules/tournaments/schemas/useEditTournamentSchema';
import { useEditTournamentMutation } from '@/modules/tournaments/hooks/useEditTournamentMutation';

type EditTournamentFormProps = {
  defaultValues: {
    title: string;
    description: string;
    rules: string;
    startDate: string;
    streamUrl: string;
  };
  tournamentId: number;
  modalCloseHandler?: () => void;
};

export function EditTournamentForm({
  defaultValues,
  tournamentId,
  modalCloseHandler,
}: EditTournamentFormProps) {
  const t = useTranslations('tournaments.editForm');
  const editTournamentSchema = useEditTournamentSchema();
  const { title, description, rules, startDate, streamUrl } = defaultValues;

  const { mutate } = useEditTournamentMutation();

  const { control, handleSubmit, getValues } = useForm({
    defaultValues: {
      title,
      description,
      rules,
      startDate: new Date(startDate).toLocaleDateString('en', {
        // dateStyle: 'short',
        formatMatcher: 'basic',
      }),
      streamUrl,
    },
    resolver: zodResolver(editTournamentSchema),
  });

  console.log(getValues());

  const modalCloser = () => {
    if (modalCloseHandler) {
      modalCloseHandler();
    }
  };

  const onSubmit = (tournamentId: number, values: EditTournamentSchemaType) => {
    mutate({ tournamentId, values });
    modalCloser();
  };

  return (
    <div className="space-y-4 py-2">
      <form
        className="flex flex-col gap-3"
        onSubmit={handleSubmit((values) => onSubmit(tournamentId, values))}
      >
        <Input
          label={t('titleLabel')}
          controllerProps={{ name: 'title', control }}
          placeholder={t('titlePlaceholder')}
          required
        />
        <TextArea
          label={t('descriptionLabel')}
          placeholder={t('descriptionPlaceholder')}
          controllerProps={{ name: 'description', control }}
          rows={3}
          required
        />
        <TextArea
          label={t('rulesLabel')}
          placeholder={t('rulesPlaceholder')}
          controllerProps={{ name: 'rules', control }}
          rows={6}
        />
        <Input
          label={t('startDateLabel')}
          controllerProps={{ name: 'startDate', control }}
          type="date"
          placeholder={t('startDatePlaceholder')}
          required
        />
        <Input
          label={t('streamUrlLabel')}
          controllerProps={{ name: 'streamUrl', control }}
          type="url"
          placeholder="https://twitch.tv/..."
        />
        <div className="w-full flex justify-end gap-2 mt-3">
          <button
            type="button"
            className="px-5 py-2.5 rounded-lg text-sm border border-[#1e2733] text-slate-400 hover:text-slate-200 hover:cursor-pointer transition-colors"
            onClick={modalCloser}
          >
            Cancel
          </button>
          <button className="bg-red-600 hover:bg-red-500 hover:cursor-pointer disabled:opacity-50 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
