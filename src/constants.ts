import path from "node:path"

export const __dirname = path.resolve()
export const appDir = path.join(__dirname, "app")
export const appHTMLFile = path.join(appDir, "index.html")
export const cacheDir = path.join(__dirname, "cache")
export const selectorsCacheFile = path.join(cacheDir, "selectors.json")
