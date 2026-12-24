/** Resolves a /public file against Vite's base path so it works on GitHub Pages sub-paths. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
