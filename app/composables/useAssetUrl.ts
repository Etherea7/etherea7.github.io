/**
 * Get the full URL for a public asset, accounting for the app's baseURL
 * This is necessary for GitHub Pages deployment where baseURL is not '/'
 */
export const useAssetUrl = (path: string): string => {
    const config = useRuntimeConfig()
    const baseURL = config.app.baseURL || '/'

    // Remove leading slash from path if present
    const cleanPath = path.startsWith('/') ? path.slice(1) : path

    // Combine baseURL with path, ensuring no double slashes
    const fullPath = baseURL.endsWith('/')
        ? `${baseURL}${cleanPath}`
        : `${baseURL}/${cleanPath}`

    return fullPath
}
