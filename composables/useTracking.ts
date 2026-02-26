/**
 * Centralized tracking composable.
 * All dataLayer.push calls go through here – SSR-safe via import.meta.client.
 */
export const useTracking = () => {
    const trackEvent = (eventName: string, data: Record<string, unknown> = {}) => {
        if (import.meta.client) {
            window.dataLayer = window.dataLayer || []
            window.dataLayer.push({ event: eventName, ...data })
        }
    }

    return { trackEvent }
}
