import { defineStore } from 'pinia';
import { getCartItems, addItemToCart, updateItemSize, updateItemCount, removeItemFromCart, clearCart, type Item } from '~/services/db';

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
      this.calculateTotalCost();
    },

    async changeCountByKey(count: number, key: number) {
      const itemIndex = this.items.findIndex(item => item.key === key);
      if (itemIndex !== -1) {
        this.items[itemIndex].itemCount = count;
        await updateItemCount(key, count); // Update the item count in the database
        this.calculateTotalCost();
      } else {
        console.error('Item not found');
      }
    },

    async clearVoucher() {
      this.voucher = { code: '', sale: 0, active: false, salePercent: 0 };
      this.items = this.items.filter(item => item.id !== 9999999999);
      this.calculateTotalCost();
    },

    async setPurchaseDetails(details: Details, sale: number) {
      this.purchaseSale = sale;
      this.purchaseDetails = details;
    },

    async setVoucher(voucher_: Voucher) {
      this.voucher = voucher_;
      this.calculateTotalCost();
    },
    async addItemWithValidation(item: Item) {


      let itemType = {
        costItem: item.costItem,
        allDots: item.allDots ? JSON.parse(JSON.stringify(item.allDots)) : undefined, // Default to an empty array if undefined
        description: item.description,
        length: item.length,
        closureType: item.closureType,
        customized: item.customized,
        id: item.id,
        itemCount: item.itemCount,
        generatorImages: item.generatorImages,
        image: item.image ? JSON.parse(JSON.stringify(item.image)) : undefined, // Default to an empty string if undefined
      }

      this.items.push(itemType);

      await addItemToCart(itemType);


      this.calculateTotalCost();
    },
    async removeItemAtIndex(key: number) {
      const itemIndex = this.items.findIndex(item => item.key === key);
      if (itemIndex !== -1) {
        if (this.items[itemIndex].itemCount > 1) {
          this.items[itemIndex].itemCount--;
          await updateItemCount(key, this.items[itemIndex].itemCount); // Update the item count in the database
        } else {
          this.items.splice(itemIndex, 1);
          await removeItemFromCart(key);
        }
        this.calculateTotalCost();
      } else {
        console.error('Item not found');
      }
    },

    async changeSize(key: number, newSize: string) {
      const itemIndex = this.items.findIndex(item => item.key === key);
      if (itemIndex !== -1) {
        this.items[itemIndex].length = newSize;
        await updateItemSize(key, newSize); // Update the item size in the database
        this.calculateTotalCost();
      } else {
        console.error('Item not found');
      }
    },
    async removeAllItems() {
      this.items = [];
      await clearCart();
      this.calculateTotalCost();
      this.discountAmount = 0;
      this.voucher = { code: '', sale: 0, active: false, salePercent: 0 };
    },
    calculateTotalCost() {

      console.log("jo")


      this.allCost = 0;
      this.allCostWithoutShipping = 0;
      this.allCostWithoutShippingSale = 0;
      const sale = this.voucher?.sale ?? 0;
      this.discountAmount = 0;

      this.items.forEach((item, index) => {


        this.allCostWithoutShipping += (item.costItem - item.costItem * sale) * item.itemCount;
        this.allCostWithoutShippingSale += item.costItem * item.itemCount;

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
