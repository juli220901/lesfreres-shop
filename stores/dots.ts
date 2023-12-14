// Importiere defineStore und das Generikum Ref
import { defineStore } from 'pinia';

// Definiere den Typ für Dots
type DotsType = Array<string>;

// Verwende defineStore mit Generikum Ref<DotsType>
export const useDotsStore = defineStore('dots', {
  state: (): { dots: DotsType } => ({
    dots: [],
  }),

  actions: {
    // Verwende DotsType als Typ für newDots, nicht Ref<DotsType>
    setDots(newDots: DotsType) {
      // Weise newDots direkt zu
      this.dots = newDots;
    },
  },
});
