// Importiere defineStore und das Generikum Ref
import { defineStore } from 'pinia';

// Definiere den Typ für Dots
type DotsType = Array<string>;

// Verwende defineStore mit Generikum Ref<DotsType>
export const useDotsStore = defineStore('dots', {
  state: (): { dots: DotsType, length: number } => ({
    dots: [],
    length: 10,
  }),

  actions: {
    // Verwende DotsType als Typ für newDots, nicht Ref<DotsType>
    setDots(newDots: DotsType, length_: number) {
      // Weise newDots direkt zu
      this.dots = newDots;
      this.length = length_;
    },
    async updateLength(length_: number) {
      this.length = length_;
    },
  },
});
