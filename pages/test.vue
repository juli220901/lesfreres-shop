<!-- /pages/index.vue -->
<template>
    <div>
        <input v-model="inputName" placeholder="Enter your name" />
        <button @click="updateName">Submit</button>
        <p>Your name is: {{ name }}</p>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLocalState } from '../composables/useLocalState'

// Local state for the stored name
const name = useLocalState < string > ('name', 'Default Name')

// Local state for the input value
const inputName = ref(name.value)

// Function to update the stored name
const updateName = () => {
    console.log("Button clicked, updating name")
    name.value = inputName.value
    console.log("Updated name:", name.value)
}
</script>