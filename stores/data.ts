import { defineStore } from 'pinia';

type Cats = string[];

type Perle = {
  length: number;
  special: string;
  name: string;
  image: string;
  cost: number;
  color: string;
}

type Perlen = Perle[];

export const useData = defineStore({
  id: 'data',
  state: () => ({
    categories: [] as Cats,
    perlen: [] as Perlen,
  }),

  actions: {

    async setPerlen(perlen_: Perlen) {
      this.perlen = perlen_;
    },

    async setCats(cats_: Cats) {
      this.categories = cats_;
    },
  },
});
