import { useCatalogStore } from '~/stores/catalog'

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('app:mounted', () => {
        const catalogStore = useCatalogStore();
        catalogStore.loadCatalog();
    });
});
