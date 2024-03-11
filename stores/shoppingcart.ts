import { defineStore } from 'pinia';

type Item = {
  costItem: number;
  allDots: string[][];
  description: string;
  length: number;
};

type Details = any;

type totalCost = number;

type itemCount = [];

export const useShoppingcartStore = defineStore({
  id: 'shoppingcart',
  state: () => ({
    items: [] as Item[], // Array für jedes Element im Einkaufswagen
    totalCost: 0, // Variable für die Gesamtkosten
    purchaseDetails: [] as Details[],
    itemCount: {} as Record<number, number>, // Verwende ein Objekt, um Zähler für jedes Item zu speichern
  }),

  actions: {
    async setPurchaseDetails(details: Details) {
      this.purchaseDetails = [];
      this.purchaseDetails = details;
    },
    async setItemCount(itemCount_: []) {
      this.itemCount = itemCount_;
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
      this.totalCost = 0;
      this.items.forEach((item, index) => {
        if (this.itemCount[index] == null) {
          this.itemCount[index] = 1
        }
        this.totalCost = this.totalCost + item.costItem * this.itemCount[index]
      });


    },
  },
});
