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
    itemCount: [] as number[], // Definiere itemCount als Array von Zahlen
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
      this.itemCount.push(1); // Standardmäßig die Menge für das neue Item setzen
      this.calculateTotalCost(); // Berechne die Gesamtkosten nach dem Hinzufügen eines Elements
    },

    removeItemAtIndex(index: number) {
      if (this.itemCount[index] > 1) {
        this.itemCount[index] = this.itemCount[index] - 1;
      }
      else {
        this.items.splice(index, 1);
        this.itemCount.splice(index, 1); // Entferne die Menge an der gleichen Indexposition
      }
      this.calculateTotalCost(); // Berechne die Gesamtkosten nach dem Entfernen eines Elements
    },

    removeAllItems() {
      this.items = [];
      this.calculateTotalCost();
    },
    calculateTotalCost() {
      this.totalCost = 0;
      this.items.forEach((item, index) => {
        this.totalCost += item.costItem * this.itemCount[index];
      });


    },
  },
});
