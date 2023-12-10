import { defineStore } from 'pinia'

export const useDotsStore = defineStore('dots', {
  state: () => ({
    dots: ["test","test"],

  }),
})
