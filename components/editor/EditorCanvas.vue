<template>
    <div style="width: 100%" @dragover.prevent="handleDragOver" @dragleave="handleDragLeave" @drop="handleDrop">
        <!-- Ansicht: Kreis (ToggledView) -->
        <div v-if="isToggledView" class="circle-container" style="margin-top: 20px;">
            <div v-for="(dot, index) in dots" :key="index" :style="calculateCirclePosition(index, dots.length)"
                @dblclick="$emit('doubleClickDot', index, dot)" @click="$emit('clickDot', index)" class="circle-item"
                draggable="true" @dragstart="handleDragStart($event, index)">
                <div v-show="index === saveSpaceIndex" style="width: 20px;">*</div>
                <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" loading="lazy"
                    class="perlen-imageCircle" :style="{
                        width: dot.sizeX * (zoom * 100) + 'px',
                        height: dot.sizeY * (zoom * 100) + 'px'
                    }" />
            </div>
        </div>

        <!-- Ansicht: Gerade Linie (NormalView) -->
        <div v-if="!isToggledView" style="min-height: 80px; width: 100%; display: flex; flex-direction: column;"
            class="frame" id="scrollBox">

            <div class="dot-container">
                <!-- Drop indicator at the very beginning -->
                <div v-if="saveSpaceIndex === 0" class="drop-indicator" :class="{ 'dragging': isDragging }"></div>
                
                <div v-for="(dot, index) in dots" :key="index" @dblclick="$emit('doubleClickDot', index, dot)"
                    @click="$emit('clickDot', index)" class="draggable-dot" draggable="true"
                    @dragstart="handleDragStart($event, index)" @dragend="handleDragEnd">
                    <div style="display: flex; justify-content: space-around; align-items: center;">
                        <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" loading="lazy"
                            class="perlen-image"
                            :style="{ '--zoom': zoom, '--sizeX': dot.sizeX, '--sizeY': dot.sizeY }" />
                        
                        <!-- Drop indicator after each bead -->
                        <div v-if="saveSpaceIndex === index + 1" class="drop-indicator" :class="{ 'dragging': isDragging }"></div>
                    </div>
                </div>

                <!-- Fallback drop area if empty -->
                <div v-if="dots.length === 0 && isDragging" class="drop-indicator large dragging"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
    dots: { type: Array, required: true },
    isToggledView: { type: Boolean, required: true },
    zoom: { type: Number, required: true },
    mid: { type: Number, required: true },
    saveSpaceIndex: { type: Number, default: null }
});

const emit = defineEmits(['clickDot', 'doubleClickDot', 'updateSaveSpaceIndex', 'dropNewDot', 'moveDot', 'dragBeadStart', 'dragBeadEnd']);

const isDragging = ref(false);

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

const handleDragStart = (event, index) => {
    isDragging.value = true;
    event.dataTransfer.setData('application/json', JSON.stringify({
        type: 'move-dot',
        index: index
    }));
    event.dataTransfer.dropEffect = 'move';
    emit('dragBeadStart');
};

const handleDragEnd = () => {
    isDragging.value = false;
    emit('dragBeadEnd');
    emit('updateSaveSpaceIndex', null);
};

const handleDragOver = (event) => {
    isDragging.value = true;
    const dotElements = document.querySelectorAll('.draggable-dot');
    let closestIndex = props.dots.length;

    if (dotElements.length === 0) {
        closestIndex = 0;
    } else {
        // Find the index based on mouse X position relative to bead elements
        for (let i = 0; i < dotElements.length; i++) {
            const rect = dotElements[i].getBoundingClientRect();
            const midX = rect.left + rect.width / 2;
            if (event.clientX < midX) {
                closestIndex = i;
                break;
            }
        }
    }

    emit('updateSaveSpaceIndex', closestIndex);
};

const handleDragLeave = (event) => {
    // Check if we are really leaving the canvas, not just entering a child
    if (event.target === event.currentTarget) {
        // isDragging.value = false; // Keep it true for now to avoid flickering, reset on drop/dragend
    }
};

const handleDrop = (event) => {
    isDragging.value = false;
    const rawData = event.dataTransfer.getData('application/json');
    if (!rawData) return;

    try {
        const data = JSON.parse(rawData);
        const targetIndex = props.saveSpaceIndex !== null ? props.saveSpaceIndex : props.dots.length;

        if (data.type === 'new-dot') {
            emit('dropNewDot', { index: targetIndex, dots: data.dots });
        } else if (data.type === 'move-dot') {
            emit('moveDot', { from: data.index, to: targetIndex });
        }
    } catch (e) {
        console.error('Failed to parse drop data', e);
    }
    
    emit('updateSaveSpaceIndex', null);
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
    cursor: grab;
}

.perlen-imageCircle {
    width: var(--sizeX, 20px);
    height: var(--sizeY, 20px);
}

.perlen-image {
    width: calc(var(--zoom) * (15px + (var(--sizeX) * 100px)));
    height: calc(var(--zoom) * (15px + (var(--sizeY) * 100px)));
    cursor: grab;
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
    justify-content: center;
    min-width: 100%;
}

.draggable-dot {
    display: inline-block;
}

.drop-indicator {
    width: 4px;
    height: 40px;
    background-color: #007bff;
    margin: 0 10px;
    border-radius: 2px;
    display: inline-block;
    vertical-align: middle;
    box-shadow: 0 0 8px rgba(0, 123, 255, 0.5);
    
    &.large {
        width: 20px;
        height: 60px;
    }
}
</style>
