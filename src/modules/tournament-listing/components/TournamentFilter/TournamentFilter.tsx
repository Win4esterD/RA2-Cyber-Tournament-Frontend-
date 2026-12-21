'use client';
import { Input } from '@/modules/shared/ui/Input/Input';
import { useForm, useWatch } from 'react-hook-form';
import { LuSearch } from 'react-icons/lu';

type TournamentStatusFilter = 'all' | 'registration' | 'ongoing' | 'completed';

const activeButtonStyle =
  'px-4 py-2.5 rounded-lg text-sm font-medium transition-colors bg-red-600 text-white';

const inactiveButtonStyle =
  'px-4 py-2.5 rounded-lg text-sm font-medium transition-colors bg-[#0d1219] border border-[#1e2733] text-slate-400 hover:text-slate-200';

export function TournamentFilter() {
  const { control, setValues } = useForm({
    defaultValues: {
      tournamentName: '',
      tournamentStatus: 'all',
    },
  });

  const tournamentStatus = useWatch({ control, name: 'tournamentStatus' });

  const setTournamentStatusFilter = (status: TournamentStatusFilter) => {
    setValues({ tournamentStatus: status });
  };

  const setActiveButtonStyles = (buttonName: TournamentStatusFilter) => {
    return buttonName === tournamentStatus ? activeButtonStyle : inactiveButtonStyle;
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="w-full">
        <Input
          controllerProps={{ name: 'tournamentName', control }}
          Icon={LuSearch}
          placeholder="Search tournaments..."
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setTournamentStatusFilter('all')}
          className={setActiveButtonStyles('all')}
        >
          All
        </button>
        <button
          onClick={() => setTournamentStatusFilter('registration')}
          className={setActiveButtonStyles('registration')}
        >
          Registration
        </button>
        <button
          onClick={() => setTournamentStatusFilter('ongoing')}
          className={setActiveButtonStyles('ongoing')}
        >
          Ongoing
        </button>
        <button
          onClick={() => setTournamentStatusFilter('completed')}
          className={setActiveButtonStyles('completed')}
        >
          Completed
        </button>
      </div>
    </div>
  );
}
