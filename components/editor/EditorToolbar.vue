<template>
    <div class="sticky">
        <div class="button-row-top" style="margin-bottom: 15px;">
            <div class="showSmall" style="width: 100%; padding: 0 10px; box-sizing: border-box;">
                <div class="mobile-toolbar-grid">
                    <div class="dropdown w-full">
                        <button class="dropdown-button toolbar-btn w-full" @click.stop="toggleDropdown">
                            Anzahl: {{ dotAmount }}
                        </button>
                        <div class="dropdown-content w-full" style="z-index: 10" v-if="dropdownOpen">
                            <p @click="updateAmount(1)">1</p>
                            <p @click="updateAmount(2)">2</p>
                            <p @click="updateAmount(3)">3</p>
                            <p @click="updateAmount(4)">4</p>
                            <p @click="updateAmount(5)">5</p>
                            <p @click="updateAmount(6)">6</p>
                            <p @click="updateAmount(7)">7</p>
                            <p @click="updateAmount(8)">8</p>
                            <p @click="updateAmount(9)">9</p>
                            <p @click="updateAmount(10)">10</p>
                        </div>
                    </div>

                    <button class="toolbar-btn w-full text-truncate" @click="$emit('toggleAction')">{{ actionText
                    }}</button>

                    <div class="zoomBtn button-mid toolbar-btn w-full flex-between">
                        <button class="noBtn" @click="$emit('zoomOut')">-</button>
                        <p @click="$emit('zoomBack')" class="zoom-text">Zoom</p>
                        <button class="noBtn" @click="$emit('zoomIn')">+</button>
                    </div>

                    <button class="toolbar-btn w-full text-truncate" @click="$emit('toggleView')">{{ viewText
                    }}</button>
                </div>
            </div>

            <div class="showBig" style="width: 100%;">
                <div class="button-row-top">
                    <div class="button-left">
                        <div class="dropdown" style="margin-right: 10px;">
                            <button class="dropdown-button toolbar-btn" @click.stop="toggleDropdown">
                                Perlen pro Klick: {{ dotAmount }}
                            </button>
                            <div class="dropdown-content" style="z-index: 10" v-if="dropdownOpen">
                                <p @click="updateAmount(1)">1</p>
                                <p @click="updateAmount(2)">2</p>
                                <p @click="updateAmount(3)">3</p>
                                <p @click="updateAmount(4)">4</p>
                                <p @click="updateAmount(5)">5</p>
                                <p @click="updateAmount(6)">6</p>
                                <p @click="updateAmount(7)">7</p>
                                <p @click="updateAmount(8)">8</p>
                                <p @click="updateAmount(9)">9</p>
                                <p @click="updateAmount(10)">10</p>
                            </div>
                        </div>

                        <button class="toolbar-btn" style="margin-right: 10px;" @click="$emit('toggleAction')">{{
                            actionText }}</button>
                        <button class="toolbar-btn" @click="$emit('resetDots')"> Zurücksetzen</button>
                    </div>

                    <div class="zoomBtn toolbar-btn">
                        <div class="button-mid">
                            <button class="noBtn" style="margin-right: 5px; width: 40px;"
                                @click="$emit('zoomOut')">-</button>
                            <p @click="$emit('zoomBack')" style="text-align: center; margin: 0px; cursor: pointer;">Zoom
                            </p>
                            <button class="noBtn" style="margin-left: 5px; width: 40px;"
                                @click="$emit('zoomIn')">+</button>
                        </div>
                    </div>

                    <div class="button-rigth">
                        <button class="toolbar-btn" style="margin-right: 10px;" @click="$emit('toggleView')">{{ viewText
                        }}</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
    dotAmount: { type: Number, required: true },
    actionText: { type: String, required: true },
    viewText: { type: String, required: true }
});

const emit = defineEmits([
    'updateDotAmount', 'toggleAction', 'deleteAll',
    'zoomOut', 'zoomBack', 'zoomIn', 'toggleView', 'resetDots'
]);

const dropdownOpen = ref(false);

const toggleDropdown = () => {
    dropdownOpen.value = !dropdownOpen.value;
};

const updateAmount = (amount) => {
    emit('updateDotAmount', amount);
    dropdownOpen.value = false;
};

const handleOutsideClick = (event) => {
    const dropdown = document.querySelector('.dropdown-content');
    if (dropdown && !dropdown.contains(event.target) && dropdownOpen.value) {
        dropdownOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleOutsideClick);
});

onUnmounted(() => {
    document.removeEventListener('click', handleOutsideClick);
});
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.sticky {
    background-image: url("/images/startPage/background.jpg");
}

.toolbar-btn {
    height: 40px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    box-sizing: border-box;
    margin: 0;
}

.mobile-toolbar-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    width: 100%;
}

.w-full {
    width: 100%;
}

.text-truncate {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px !important;
}

.flex-between {
    display: flex;
    justify-content: space-between !important;
    align-items: center;
    padding: 0 10px !important;
}

.flex-between .noBtn {
    width: 30px !important;
    margin: 0 !important;
    padding: 0 !important;
    font-size: 1.2rem;
}

.zoom-text {
    flex: 1;
    text-align: center;
    margin: 0;
    font-size: 14px;
}

.button-left {
    width: 50%;
    height: 40px;
    display: flex;
}

.button-rigth {
    width: 50%;
    height: 40px;
    display: flex;
    justify-content: flex-end;
}

.noBtn {
    text-decoration: none;
    border: none;
    background: transparent;
    cursor: pointer;
    height: 100%;
}

.button-row-top {
    width: 100%;
    height: auto;
    min-height: 40px;
    display: flex;
    align-items: center;
}

.zoomBtn {
    border: 2px solid black;
    border-radius: 5px;
    background-color: style.$primary-color;
}

.button-mid {
    text-align: center;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    height: 100%;
}
</style>
