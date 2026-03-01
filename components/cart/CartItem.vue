<template>
  <div class="vertikalSmall itemContainer" style="display: flex;">
    <div class="cartItem" style="width: auto; margin-top: 0%;">
      <div>
        <h3>{{ item.description }}</h3>
      </div>

      <div v-if="item.id != 9999999999" class="horizontal"
        style="margin-bottom: 5px; margin-top: -5px; justify-content: space-between;">
        <p style="margin-left: 20px;">Preis: {{ item.costItem.toFixed(2) }}€</p>
        <p v-if="item.id != 9999998 && item.id != 20" style="margin-right: 20px;"> Size: {{ item.length }}</p>

        <BaseDropdown v-if="item.id == 9999998 || item.id == 20" :label="`Größe: ${item.length}`"
          :options="['S', 'M', 'L']" @select="$emit('updateSize', $event, index, item.key)" style="margin-right: 10px;"
          :buttonStyle="{ padding: '4px 10px', fontSize: '0.85rem', width: 'auto' }" />
      </div>

      <div v-if="item.id == 9999999999" class="horizontal"
        style="margin-bottom: 5px; margin-top: -5px; justify-content: space-between; width: 100%; text-align: center;">
        <p style="width: 100%; text-align: center;">Wert: {{ item.costItem.toFixed(2) }}€</p>
      </div>

      <div style="display: flex; justify-content: center; align-items: center; gap: 8px; flex-wrap: wrap;">
        <button class="cart-btn" @click="$emit('remove', item.key)">Löschen</button>
        <button class="cart-btn" v-if="item.id != 9999999999" @click="$emit('edit', index)"
          :disabled="!item.customized">
          Bearbeiten
        </button>

        <BaseDropdown v-if="item.id != 9999999999" :label="`Menge: ${item.itemCount}`" :options="[1, 2, 3]"
          @select="$emit('updateCount', $event, item.key, index)"
          :buttonStyle="{ padding: '4px 10px', fontSize: '0.85rem', width: 'auto' }" />
      </div>
      <div style="height: 10px;"></div>
    </div>

    <div v-if="item.customized" class="image-container" style="height: 100px;">
      <img v-for="(dot, dotIndex) in item.allDots" :key="dotIndex" :src="`/images/perlen/${dot.image}`" alt="Perle"
        :style="{ width: `${(dot.sizeX * 40)}px`, height: `${(dot.sizeY * 40)}px` }" />
    </div>
    <div v-else-if="item.id === 9999998" class="imageContainer" style="padding: 5px;">
      <div class="image-stack">
        <NuxtImg @click="$emit('goToProduct', item.id)" :src="`/images/Generator/${item.generatorImages[0]}`"
          alt="produkt" class="img" />
        <NuxtImg @click="$emit('goToProduct', item.id)" :src="`/images/Generator/${item.generatorImages[1]}`"
          alt="produkt" class="img" />
        <NuxtImg @click="$emit('goToProduct', item.id)" :src="`/images/Generator/${item.generatorImages[2]}`"
          alt="produkt" class="img" />
      </div>
    </div>
    <div v-else class="imageContainer" style="padding: 5px;">
      <NuxtImg @click="$emit('goToProduct', item.id)" class="borderBlack" :src="`/images/produkte/${item.image[0]}`"
        :alt="`Produktbild ${item.description}`" :placeholder="[140, 140]" width="140" height="140" />
    </div>
  </div>
</template>

<script setup>
import BaseDropdown from '~/components/BaseDropdown.vue';

defineProps({
  item: { type: Object, required: true },
  index: { type: Number, required: true }
});

defineEmits(['remove', 'edit', 'updateCount', 'updateSize', 'goToProduct']);
</script>

<style scoped lang="scss">
.itemContainer {
  margin-top: 38px;
  border: 2px solid black;
  border-radius: 4px;
  min-height: 90px;
  margin-left: 10px;
  margin-right: 10px;
  background-color: white;
}

.cartItem {
  min-width: 300px;
  justify-content: center;
  text-align: center;
  align-items: center;
  margin-top: 30px;
}

.horizontal {
  display: flex;
  flex-direction: row;
}

.image-container {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  width: 90%;
  margin: auto;
  margin-left: 10px;
  height: auto;
  align-items: center;
  margin-right: 10px;
}

.imageContainer {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-stack {
  position: relative;
  width: 100px;
  height: 140px;
}

.img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100px;
  height: 140px;
  border: 2px solid black;
  border-radius: 5px;
  cursor: pointer;
}

.borderBlack {
  cursor: pointer;
  border: 2px solid black;
  border-radius: 4px;
}

.cart-btn {
  background-color: transparent;
  color: #111;
  border: 1px solid #111;
  padding: 4px 10px;
  font-size: 0.85rem;
  font-family: inherit;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s ease;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background-color: #111;
    color: #fff;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    border-color: #ccc;
    color: #999;
  }
}

@media(max-width: 768px) {
  .vertikalSmall {
    display: flex;
    flex-direction: column;
  }
}
</style>
