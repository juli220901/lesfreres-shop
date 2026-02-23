<template>
    <div style="width: 100%">
        <!-- Ansicht: Kreis (ToggledView) -->
        <div v-if="isToggledView" class="circle-container" style="margin-top: 20px;">
            <div v-for="(dot, index) in dots" :key="index" 
                :style="calculateCirclePosition(index, dots.length)"
                @dblclick="$emit('doubleClickDot', index, dot)" 
                @click="$emit('clickDot', index)" 
                class="circle-item">
                <div v-show="index === saveSpaceIndex" style="width: 20px;">*</div>
                <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" loading="lazy"
                    class="perlen-imageCircle" :style="{
                        width: dot.sizeX * (zoom * 100) + 'px',
                        height: dot.sizeY * (zoom * 100) + 'px'
                    }" />
            </div>
        </div>

        <!-- Ansicht: Gerade Linie (NormalView) -->
        <div v-if="!isToggledView"
            style="min-height: 80px; width: 100%; margin-bottom: 15px; display: flex; flex-direction: column;"
            class="frame" id="scrollBox">
            <div>
                <div :style="{ width: `${mid * 2}px` }" class="mitte" v-if="mid > 100">
                    <div class="borderTop" v-if="mid > 100"
                        :style="{ width: `${mid}px`, display: 'flex', justifyContent: 'space-around' }">
                    </div>mitte
                </div>
            </div>

            <div class="dot-container">
                <div v-for="(dot, index) in dots" :key="index" 
                    @dblclick="$emit('doubleClickDot', index, dot)"
                    @click="$emit('clickDot', index)">
                    <div style="display: flex; justify-content: space-around;">
                        <div v-show="index === saveSpaceIndex" style="width: 20px;"></div>
                        <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" loading="lazy" class="perlen-image"
                            :style="{ '--zoom': zoom, '--sizeX': dot.sizeX, '--sizeY': dot.sizeY }" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    dots: { type: Array, required: true },
    isToggledView: { type: Boolean, required: true },
    zoom: { type: Number, required: true },
    mid: { type: Number, required: true },
    saveSpaceIndex: { type: Number, default: null }
});

defineEmits(['clickDot', 'doubleClickDot']);

const calculateCirclePosition = (index, totalDots) => {
    const radius = 140; // Radius des Kreises in Pixel
    const angle = (index / totalDots) * 2 * Math.PI; // Winkel für jede Perle
    const x = radius * Math.cos(angle) + radius; // X-Position
    const y = radius * Math.sin(angle) + radius; // Y-Position

    return {
        left: `${x}px`,
        top: `${y}px`
    };
};
</script>

<style scoped lang="scss">
.circle-container {
    position: relative;
    width: 300px;
    height: 300px;
    margin: auto;
    border-radius: 50%;
}

.circle-item {
    position: absolute;
    transform: translate(-50%, -50%);
}

.perlen-imageCircle {
    width: var(--sizeX, 20px);
    height: var(--sizeY, 20px);
}

.perlen-image {
    width: calc(var(--zoom) * (15px + (var(--sizeX) * 100px)));
    height: calc(var(--zoom) * (15px + (var(--sizeY) * 100px)));
}

.mitte {
    text-align: center;
}

.frame {
    width: auto;
    padding-top: 15px;
    box-sizing: border-box;
    overflow: auto;
    white-space: nowrap;
    border: 1px solid black;
    border-radius: 5px;
    background-color: #f7f7f7; // default primary color
    display: flex;
}

.borderTop {
    border-top: 2px solid #000;
}

.dot-container {
    white-space: nowrap;
    align-items: center;
    display: flex;
}

.dot-container>div {
    display: inline-block;
}
</style>
