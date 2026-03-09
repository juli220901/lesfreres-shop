import { defineStore } from 'pinia';
import { getCartItems, addItemToCart, updateItemSize, updateItemCount, removeItemFromCart, clearCart, type Item } from '~/services/db';

type Details = any;

export const useShoppingcartStore = defineStore('shoppingcart', {
  state: () => ({
    items: [] as Item[],
    purchaseDetails: [] as Details[],
    purchaseSale: 0,
    shippingCost: 4.99,
    allCost: 0,
    voucher: "",//hier
    voucherPercent: 0,//hier
    allCostWithoutShipping: 0,
    allCostWithoutShippingSale: 0,
    useStoreCredit: false,
    storeCreditAmount: 0,
    appliedStoreCreditDisplay: 0, // actual amount deducted (incl. shipping portion)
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


    async setPurchaseDetails(details: Details, sale: number) {
      this.purchaseSale = sale;
      this.purchaseDetails = details;
    },

    async applyVoucher(voucher: { code: string; discount_percent: number }) {
      // Speichere den Gutscheincode und den Rabatt in Prozent
      this.voucher = voucher.code;
      this.voucherPercent = voucher.discount_percent;
      if (voucher.discount_percent) {

        this.calculateTotalCost();
      }

    },
    async applyVoucherCode(code: string) {
      // Speichere den Gutscheincode und den Rabatt in Prozent
      this.voucher = code;
    },

    async removeVoucher() {
      // Speichere den Gutscheincode und den Rabatt in Prozent
      this.voucher = "";
      this.voucherPercent = 0;
      // Berechne den neuen Rabatt auf die Gesamtkosten ohne Versand
      this.allCostWithoutShippingSale = this.allCostWithoutShipping;

      // Berechne die Gesamtkosten erneut mit dem aktualisierten Rabatt
      this.calculateTotalCost();


    },

    async toggleStoreCredit(useIt: boolean) {
      this.useStoreCredit = useIt;
      this.calculateTotalCost();
    },

    async setStoreCreditAmount(amount: number) {
      this.storeCreditAmount = amount;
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
        inspirationAuthorId: item.inspirationAuthorId || undefined,
      }

      this.items.push(itemType);


      if (item.id != 9999999999) {
        await addItemToCart(itemType);
      }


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
    },
    calculateTotalCost() {
      this.allCost = 0;
      this.allCostWithoutShipping = 0;
      this.allCostWithoutShippingSale = 0;

      let totalCents = 0;
      let totalSaleCents = 0;
      let voucherCents = 0;

      this.items.forEach((item) => {
        const itemCents = Math.round(item.costItem * 100);
        if (item.id === 9999999999) {
          // It's a fixed-amount voucher (negative cost)
          voucherCents = Math.abs(itemCents);
        } else {
          totalCents += itemCents * item.itemCount;
          totalSaleCents += itemCents * item.itemCount;
        }
      });

      const rawSubtotalCents = totalCents; // Save BEFORE any discounts

      // Apply percentage voucher first if present
      if (this.voucherPercent != 0) {
        totalCents = Math.round(totalCents * (1 - (this.voucherPercent / 100)));
      }

      // Apply fixed amount voucher
      const subtotalAfterPercentCents = totalCents;
      const productDiscountFromVoucherCents = Math.min(voucherCents, subtotalAfterPercentCents);
      totalCents -= productDiscountFromVoucherCents;

      const leftoverVoucherCents = voucherCents - productDiscountFromVoucherCents;

      this.allCostWithoutShipping = totalCents / 100;
      this.allCostWithoutShippingSale = totalSaleCents / 100;

      // Calculate shipping based on raw subtotal before any discounts
      this.calculateShippingCost(rawSubtotalCents / 100);

      // Remaining voucher covers shipping
      let effectiveShippingCents = Math.round(this.shippingCost * 100);
      if (leftoverVoucherCents > 0) {
        effectiveShippingCents = Math.max(0, effectiveShippingCents - leftoverVoucherCents);
      }
      this.shippingCost = effectiveShippingCents / 100;

      // Apply store credit AFTER shipping is determined
      const totalAfterVoucherAndShippingCents = Math.round(this.allCostWithoutShipping * 100) + effectiveShippingCents;

      if (this.useStoreCredit && this.storeCreditAmount > 0) {
        let scCents = Math.round(this.storeCreditAmount * 100);
        if (scCents > totalAfterVoucherAndShippingCents) {
          scCents = totalAfterVoucherAndShippingCents;
        }
        this.appliedStoreCreditDisplay = scCents / 100;
        this.allCost = Math.max(0, (totalAfterVoucherAndShippingCents - scCents) / 100);
      } else {
        this.appliedStoreCreditDisplay = 0;
        this.allCost = totalAfterVoucherAndShippingCents / 100;
      }
    },
    calculateShippingCost(rawSubtotal?: number) {
      // Use raw subtotal (before discounts) to determine free-shipping eligibility.
      const subtotalForShipping = rawSubtotal ?? this.allCostWithoutShipping;
      if (subtotalForShipping > 0 && subtotalForShipping < 30) {
        this.shippingCost = 4.99;
      } else {
        this.shippingCost = 0;
      }
      // allCost is set here; it may be overridden by store credit logic above
      this.allCost = (Math.round(this.shippingCost * 100) + Math.round(this.allCostWithoutShipping * 100)) / 100;
    },
  },
});
