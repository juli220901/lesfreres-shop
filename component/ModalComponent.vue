<template>
    <div v-if="isOpen"
        style="display: flex; align-items: center; justify-content: center; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.5);">
        <div class="modal">
            <div class="modal-content">
                <div style="padding-left: 94%;"> <button class="close" @click="$emit('close')">&times;</button>
                </div>
                <slot></slot> <!-- Hier wird der Inhalt des Modals eingefügt -->
            </div>
        </div>
    </div>

</template>

<script setup>
defineProps({
    isOpen: Boolean
});
</script>

<style lang="scss">
@import '~/style.scss';


.modal {
    width: 50%;
    /* Legt die Hauptachse horizontal */
    border: 1px solid #000;
    border-radius: 4px;
    padding: 5px;
    text-align: center;
    background-color: $primary-color;

}

.modal-content {
    width: auto;

    /* Inhalt-Styling */
}

.close {
    width: 30px;
    height: 30px;
    /* Schließen-Button-Styling */
}
</style>