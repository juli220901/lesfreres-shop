// /composables/useLocalState.ts
import { ref, watch } from 'vue'

export function useLocalState<T>(key: string, defaultValue: T) {
    const state = ref<T>(defaultValue)

    if (process.client) {
        const storedValue = localStorage.getItem(key)
        state.value = storedValue ? JSON.parse(storedValue) : defaultValue

        watch(state, (newValue) => {
            localStorage.setItem(key, JSON.stringify(newValue))
        })
    }

    return state
}
