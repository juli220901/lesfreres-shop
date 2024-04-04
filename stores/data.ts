import { defineStore } from 'pinia';
import { perlenData, categoriesData, gruppenData } from '~/data/perlen'; // Pfad zur perlen.ts Datei


export const useData = defineStore({
  id: 'data',
  state: () => ({
    perlen: perlenData,
    categoriesUnique: categoriesData,
    gruppen: gruppenData,
  }),

  actions: {


  },
});
