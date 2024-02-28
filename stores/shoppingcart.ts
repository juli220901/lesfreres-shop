import { defineStore } from 'pinia';

type Item = {
  costItem: number;
  allDots: string[][];
  description: string;
  length: number;
};

type Details = any;

type totalCost = number;

export const useShoppingcartStore = defineStore({
  id: 'shoppingcart',
  state: () => ({
    items: [] as Item[], // Array für jedes Element im Einkaufswagen
    totalCost: 0, // Variable für die Gesamtkosten
    purchaseDetails: [] as Details[],
  }),

  actions: {
    async setPurchaseDetails(details: Details) {
      this.purchaseDetails = [];
      this.purchaseDetails = details;
    },
    async addItemWithValidation(item: Item) {
      // Hier kannst du Validierungen durchführen, wenn erforderlich
      this.items.push(item);
      this.calculateTotalCost(); // Berechne die Gesamtkosten nach dem Hinzufügen eines Elements
    },

    removeItemAtIndex(index: number) {
      this.items.splice(index, 1);
      this.calculateTotalCost(); // Berechne die Gesamtkosten nach dem Entfernen eines Elements
    },

    removeAllItems() {
      this.items = [];
      this.calculateTotalCost();
    },
    calculateTotalCost() {
      this.totalCost = this.items.reduce((total, item) => total + item.costItem, 0);
    },
  },
});
