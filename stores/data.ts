import { defineStore } from 'pinia';

type Cats = string[];

type Categories = string[];


type Perle = {
  length: number;
  special: string;
  name: string;
  image: string;
  cost: number;
  color: string;
  categoriesArray: [];
}

type Perlen = Perle[];

export const useData = defineStore({
  id: 'data',
  state: () => ({
    categories: [] as Cats,
    perlen: [] as Perlen,
    categoriesUnique: [] as Categories,
  }),

  actions: {

    async setPerlen(perlen_: Perlen) {
      this.perlen = perlen_;
    },

    async setCats(cats_: Cats) {
      this.categories = cats_;
    },

    async setCategoriesUnique(categories: Categories) {
      this.categoriesUnique = categories;
    },
  },
});
