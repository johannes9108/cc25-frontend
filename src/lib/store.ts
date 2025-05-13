import { create } from "zustand";

export interface APIState {
  api: string;
  setApi: (newApi: string) => void;
}

export interface DataState {
  data: object[];
  setData: (newData: object[]) => void;
}

export interface AllDataState {
  allData: object[];
  setAllData: (newData: object[]) => void;
}

export interface ChosenKeysState {
  chosenKeys: string[];
  setChosenKeys: (newChosenKeys: string[]) => void;
}

export interface FilteredJsonDataState {
  filteredJsonData: object[];
  setFilteredJsonData: (newFilteredJsonData: object[]) => void;
}

export interface PreviewState{
  showPreview: boolean;
  setShowPreview: () => void;
}

export const useAPIStore = create<APIState>()((set) => ({
  api: "",
  setApi: (newApi: string) => set(() => ({ api: newApi })),
}));

export const useDataStore = create<DataState>()((set) => ({
  data: [],
  setData: (newData: object[]) => set(() => ({ data: newData })),
}));

export const useAllDataStore = create<AllDataState>()((set) => ({
  allData: [],
  setAllData: (newAllData: object[]) => set(() => ({ allData: newAllData })),
}));

export const useChosenKeysStore = create<ChosenKeysState>()((set) => ({
  chosenKeys: [],
  setChosenKeys: (newChosenKeys: string[]) => set(() => ({ chosenKeys: newChosenKeys })),
}));

export const useFilteredJsonDataStore = create<FilteredJsonDataState>()((set) => ({
  filteredJsonData: [],
  setFilteredJsonData: (newFilteredJsonData: object[]) =>
    set(() => ({ filteredJsonData: newFilteredJsonData })),
}));

export const useShowPreviewStore = create<PreviewState>()((set) => ({
  showPreview: false,
  setShowPreview: () => set((state) => ({showPreview: !state.showPreview}))
}));