import { defineStore } from 'pinia';
import { perlenData, categoriesData } from '~/perlen'; // Pfad zur perlen.ts Datei

const allGroupen = ["blau", "c"]

export const useData = defineStore({
  id: 'data',
  state: () => ({
    perlen: perlenData,
    categoriesUnique: categoriesData,
    gruppen: {}, // Staat für Gruppen
  }),

  actions: {


  },
});
