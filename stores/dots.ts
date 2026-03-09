// Importiere defineStore und das Generikum Ref
import { defineStore } from 'pinia';

// Definiere den Typ für Dots
type DotsType = Array<string>;

// Definiere den Typ für die Store-State
interface DotsState {
  dots: DotsType;
  length: number;
  saveName: string;
  closureType: string;
  inspirationAuthorId: string | null;
}

// Verwende defineStore mit Generikum Ref<DotsType>
export const useDotsStore = defineStore('dots', {
  state: (): DotsState => ({
    dots: [],
    length: 11,
    saveName: "",
    closureType: "silver",
    inspirationAuthorId: null
  }),

  actions: {
    // Verwende DotsType als Typ für newDots, nicht Ref<DotsType>
    setDots(newDots: DotsType, length_: number, closureType_: string, inspirationAuthorId_: string | null = null) {
      // Weise newDots direkt zu
      this.dots = newDots;
      this.length = length_;
      this.closureType = closureType_;
      this.inspirationAuthorId = inspirationAuthorId_;
    },
    setSaveName(saveName: string) {
      this.saveName = saveName;
    },
    resetDots() {
      this.dots = [];
      this.inspirationAuthorId = null;
    },
    async updateLength(length_: number) {
      this.length = length_;
    },

    async updateClosure(closureType_: string) {
      this.closureType = closureType_;
    },
  },
});
