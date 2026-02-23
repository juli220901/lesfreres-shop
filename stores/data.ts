import { defineStore } from 'pinia';
import { useCatalogStore } from './catalog';
// Keep importing the static fallback arrays just in case, or for categories
import { categoriesData, perlenData, gruppenData } from '~/data/perlen';

export const useData = defineStore({
  id: 'data',
  state: () => ({
    // We don't need state for these anymore since they are getters
  }),
  getters: {
    perlen: () => {
      const catalog = useCatalogStore();
      return catalog.beads.length > 0 ? catalog.beads : perlenData;
    },
    categoriesUnique: () => {
      const catalog = useCatalogStore();
      if (catalog.beads.length === 0) return categoriesData;

      const cats = new Set<string>();
      catalog.beads.forEach(b => {
        if (b.categories) {
          b.categories.forEach(c => cats.add(c));
        }
      });
      return Array.from(cats);
    },
    gruppen: () => {
      const catalog = useCatalogStore();
      if (catalog.beadGroups.length === 0) return gruppenData;

      // Transform the BeadGroup array into the expected object format
      const result: Record<string, any> = {};
      catalog.beadGroups.forEach(bg => {
        result[bg.name] = {
          details: [{ name: bg.name, image: bg.image }],
          dotGroup: bg.beads
        };
      });
      return result;
    }
  },
  actions: {

  },
});
