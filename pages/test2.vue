<template>
    <div>
        <h1>Shopping Cart</h1>
        <ul>
            <li v-for="(item, index) in cart.items" :key="item.id">
                <img :src="item.image" alt="Product Image" width="50" height="50" />
                <p>{{ item.description }}</p>
                <button @click="removeItem(index)">Remove</button>
                <button @click="changeSize(index, 'L')">Change Size to L</button>
            </li>
        </ul>
        <button @click="clearCart">Clear Cart</button>
        <button @click="addItem">Add Item</button>
    </div>
</template>

<script setup lang="ts">
import { onBeforeMount } from 'vue';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import type { Item } from '~/services/db';

const cart = useShoppingcartStore();

onBeforeMount(() => {
    cart.initializeCart();
});

const addItem = () => {
    const newItem: Item = {
        costItem: 10,
        allDots: [['dot1'], ['dot2']],
        description: 'Test Item',
        length: 'M',
        closureType: 'zip',
        customized: false,
        id: Date.now(),
        image: 'https://via.placeholder.com/50',
    };
    cart.addItemWithValidation(newItem);
};

const removeItem = (index: number) => {
    cart.removeItemAtIndex(index);
};

const clearCart = () => {
    cart.removeAllItems();
};

const changeSize = (index: number, size: string) => {
    cart.changeSize(index, size);
};
</script>