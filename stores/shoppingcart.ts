import { defineStore } from 'pinia';
import { getCartItems, addItemToCart, removeItemFromCart, clearCart, type Item } from '~/services/db';

type Voucher = {
  code: string;
  sale: number;
  active: boolean;
  salePercent: number;
};

type Details = any;

export const useShoppingcartStore = defineStore('shoppingcart', {
  state: () => ({
    items: [] as Item[],
    purchaseDetails: [] as Details[],
    purchaseSale: 0,
    voucher: { code: '', sale: 0, active: false, salePercent: 0 } as Voucher,
    itemCount: [] as number[],
    shippingCost: 4.99,
    discountAmount: 0,
    allCost: 0,
    allCostWithoutShipping: 0,
    allCostWithoutShippingSale: 0,
  }),
  actions: {
    async initializeCart() {
      if (typeof window === 'undefined') return;
      const savedItems = await getCartItems();
      this.items = savedItems;
      this.itemCount = savedItems.map(() => 1);
      this.calculateTotalCost();
    },
    async setPurchaseDetails(details: Details, sale: number) {
      this.purchaseSale = sale;
      this.purchaseDetails = details;
    },
    async setItemCount(itemCount_: number[]) {
      this.itemCount = itemCount_;
    },
    async setVoucher(voucher_: Voucher) {
      this.voucher = voucher_;
      this.calculateTotalCost();
    },
    async addItemWithValidation(item: Item) {
      this.items.push(item);
      this.itemCount.push(1);

      console.log(`item.allDots:`, item.allDots, `Type:`, typeof item.allDots);
      console.log(`item.image:`, item.image, `Type:`, typeof item.image);


      await addItemToCart({
        costItem: item.costItem,
        allDots: item.allDots ? JSON.parse(JSON.stringify(item.allDots)) : undefined, // Default to an empty array if undefined
        description: item.description,
        length: item.length,
        closureType: item.closureType,
        customized: item.customized,
        id: item.id,
        generatorImages: item.generatorImages,
        image: item.image ? JSON.parse(JSON.stringify(item.image)) : undefined, // Default to an empty string if undefined
      });


      this.calculateTotalCost();
    },
    async removeItemAtIndex(index: number) {
      if (this.itemCount[index] > 1) {
        this.itemCount[index]--;
      } else {
        const itemId = this.items[index].id;
        this.items.splice(index, 1);
        this.itemCount.splice(index, 1);
        await removeItemFromCart(itemId);
      }
      this.calculateTotalCost();
    },
    async changeSize(index: number, newSize: string) {
      if (index >= 0 && index < this.items.length) {
        this.items[index].length = newSize;
        await addItemToCart(this.items[index]);
        this.calculateTotalCost();
      } else {
        console.error('Ungültiger Index');
      }
    },
    async removeAllItems() {
      this.items = [];
      this.itemCount = [];
      await clearCart();
      this.calculateTotalCost();
      this.discountAmount = 0;
      this.voucher = { code: '', sale: 0, active: false, salePercent: 0 };
    },
    calculateTotalCost() {
      this.allCost = 0;
      this.allCostWithoutShipping = 0;
      this.allCostWithoutShippingSale = 0;
      const sale = this.voucher?.sale ?? 0;
      this.discountAmount = 0;

      this.items.forEach((item, index) => {
        this.allCostWithoutShipping += (item.costItem - item.costItem * sale) * this.itemCount[index];
        this.allCostWithoutShippingSale += item.costItem * this.itemCount[index];

        if (item.id === 9999999999) {
          this.discountAmount += Math.abs(item.costItem);
        }
      });

      this.calculateShippingCost();
    },
    calculateShippingCost() {
      if (this.allCostWithoutShipping < 30) {
        this.shippingCost = 4.99;
      } else {
        this.shippingCost = 0;
      }
      this.allCost = this.shippingCost + this.allCostWithoutShipping;
    },
  },
});
