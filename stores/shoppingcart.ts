import { defineStore } from 'pinia';

type Item = {
  costItem: number;
  allDots: string[][];
  description: string;
  length: number;
  closureType: string;
  customized: boolean;
  id: number;
  image: string;
};

type Voucher = {
  code: string;
  sale: number;
  active: boolean;
  salePercent: number;
}


type Details = any;

export const useShoppingcartStore = defineStore({
  id: 'shoppingcart',
  state: () => ({
    items: [] as Item[], // Array für jedes Element im Einkaufswagen
    totalCost: 0, // Variable für die Gesamtkosten
    totalCostNormal: 0,
    purchaseDetails: [] as Details[],
    purchaseSale: 0,
    voucher: { code: '', sale: 0, active: false, salePercent: 0, } as Voucher,
    itemCount: [] as number[], // Definiere itemCount als Array von Zahlen
    shippingCost: 4.99,
    fullCost: 0,
    discountAmount: 0,
  }),

  actions: {
    async setPurchaseDetails(details: Details, sale: number) {
      this.purchaseSale = sale;
      this.purchaseDetails = details;
    },
    async setItemCount(itemCount_: []) {
      this.itemCount = itemCount_;
    },
    async setVoucher(voucher_: Voucher) {
      this.voucher = voucher_;
      this.calculateTotalCost();
    },
    async addItemWithValidation(item: Item) {
      // Hier kannst du Validierungen durchführen, wenn erforderlich
      this.items.push(item);
      this.itemCount.push(1); // Standardmäßig die Menge für das neue Item setzen
      this.calculateTotalCost(); // Berechne die Gesamtkosten nach dem Hinzufügen eines Elements





    },

    calculateShippingCost() {
      if (this.totalCost < 30) {
        this.shippingCost = 4.99;

      }
      else {
        this.shippingCost = 0;

      }

      this.fullCost = this.shippingCost + this.totalCostNormal;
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
      this.itemCount = [];
      this.calculateTotalCost();
      this.discountAmount = 0;
      this.voucher = { code: '', sale: 0, active: false, salePercent: 0 };
    },

    calculateTotalCost() {
      this.totalCost = 0;
      this.totalCostNormal = 0;
      this.discountAmount = 0;
      const sale = this.voucher?.sale ?? 0; // Standardwert 0, falls `sale` null oder undefined ist

      this.items.forEach((item, index) => {
        this.totalCost += (item.costItem - item.costItem * sale) * this.itemCount[index];
        this.totalCostNormal += item.costItem * this.itemCount[index];

        if (item.id === 9999999999) {
          // Verwenden von Math.abs() um sicherzustellen, dass der Betrag positiv ist
          this.discountAmount += Math.abs(item.costItem);
        }


      });


      this.calculateShippingCost();
    },
  },
});
