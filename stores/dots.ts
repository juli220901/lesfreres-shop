// Importiere defineStore und das Generikum Ref
import { defineStore } from 'pinia';

// Definiere den Typ für Dots
type DotsType = Array<string>;

// Verwende defineStore mit Generikum Ref<DotsType>
export const useDotsStore = defineStore('dots', {
  state: (): { dots: DotsType, length: number, saveName: string } => ({
    dots: [],
    length: 10,
    saveName: "",
  }),

  actions: {
    // Verwende DotsType als Typ für newDots, nicht Ref<DotsType>
    setDots(newDots: DotsType, length_: number) {
      // Weise newDots direkt zu
      this.dots = newDots;
      this.length = length_;
    },
    setSaveName(saveName: string) {
      this.saveName = saveName;
    },
    async updateLength(length_: number) {
      this.length = length_;
    },
  },
});
