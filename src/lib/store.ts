import { create } from "zustand";

export interface APIState {
  api: string;
  setApi: (newApi: string) => void;
}

export const useAPIStore = create<APIState>()((set) => ({
  api: "",
  setApi: (newApi: string) => set(() => ({ api: newApi })),
}));

export interface DataState {
  data: Object[];
  setData: (newData: Object[]) => void;
}

export const useDataStore = create<DataState>()((set) => ({
  data: [],
  setData: (newData: Object[]) => set(() => ({ data: newData })),
}));
