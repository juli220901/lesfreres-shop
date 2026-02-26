/**
 * Type declarations for Google Tag Manager's dataLayer.
 * Extends the global Window interface so TypeScript doesn't complain
 * about window.dataLayer references throughout the codebase.
 */
interface Window {
    dataLayer: Record<string, unknown>[]
}
