import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

type TournamentsStoreType = {
  isUserHost: boolean;
  setIsUserHost: (isUserHost: boolean) => void;
};

export const useTournamentsStore = create<TournamentsStoreType>()(
  devtools((set) => ({
    isUserHost: false,
    setIsUserHost(isUserHost: boolean) {
      set(() => ({ isUserHost }), false, 'tournaments/setIsUserHost');
    },
  })),
);
