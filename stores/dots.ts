// Importiere defineStore und das Generikum Ref
import { defineStore } from 'pinia';

// Definiere den Typ für Dots
type DotsType = Array<string>;

// Verwende defineStore mit Generikum Ref<DotsType>
export const useDotsStore = defineStore('dots', {
  state: (): { dots: DotsType, length: number, saveName: string, closureType: string } => ({
    dots: [],
    length: 11,
    saveName: "",
    closureType: "silver"
  }),

  actions: {
    // Verwende DotsType als Typ für newDots, nicht Ref<DotsType>
    setDots(newDots: DotsType, length_: number, closureType_: string) {
      // Weise newDots direkt zu
      this.dots = newDots;
      this.length = length_;
      this.closureType = closureType_;

    },
    setSaveName(saveName: string) {
      this.saveName = saveName;
    },
    resetDots() {
      this.dots = []
    },
    async updateLength(length_: number) {
      this.length = length_;
    },

    async updateClosure(closureType_: string) {
      this.closureType = closureType_;
    },
  },
});
