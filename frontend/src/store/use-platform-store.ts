import { create } from 'zustand';
import type { Hospital, SortKey } from '../types/healthcare';

type PlatformState = {
  query: string;
  comparedHospitals: Hospital[];
  sort: SortKey;
  setQuery: (query: string) => void;
  setSort: (sort: SortKey) => void;
  toggleCompare: (hospital: Hospital) => void;
  clearCompare: () => void;
};

export const usePlatformStore = create<PlatformState>((set) => ({
  query: 'MRI near me',
  comparedHospitals: [],
  sort: 'Best Value',
  setQuery: (query) => set({ query }),
  setSort: (sort) => set({ sort }),
  toggleCompare: (hospital) =>
    set((state) => {
      const exists = state.comparedHospitals.some((item) => item.id === hospital.id);
      return {
        comparedHospitals: exists
          ? state.comparedHospitals.filter((item) => item.id !== hospital.id)
          : [...state.comparedHospitals, hospital].slice(0, 4)
      };
    }),
  clearCompare: () => set({ comparedHospitals: [] })
}));

