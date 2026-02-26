/**
 * SPA Page View Tracking Plugin
 *
 * Nuxt is a SPA – GTM's "All Pages" trigger only fires on initial load.
 * This plugin pushes a page_view event to the dataLayer on every route change,
 * giving GTM full visibility into all page navigations.
 */
export default defineNuxtPlugin(() => {
    const router = useRouter()

    router.afterEach((to) => {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({
            event: 'page_view',
            page_path: to.path,
            page_title: to.name?.toString() ?? to.path,
        })
    })
})
