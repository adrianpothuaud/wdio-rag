import fs from "node:fs"

import { selectorsCacheFile } from "./constants"
import { SelectorCacheItem } from "./types"

export function getSelectorsFromCache(): SelectorCacheItem[] {
  try {
    const data = fs.readFileSync(selectorsCacheFile, "utf-8")
    return JSON.parse(data) as SelectorCacheItem[]
  } catch {
    return []
  }
}

export function retrieveWorkingSelectorsFromCache(params: { elementDescription: string, pageTitle: string }): SelectorCacheItem[] | null {
  const { elementDescription, pageTitle } = params
  const selectors = getSelectorsFromCache()
  const matched = selectors.filter(item => item.elementDescription === elementDescription && item.pageTitle === pageTitle && item.working)
  if (!matched) return null
  return matched.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
}

export function generateSelectorCacheItemId(params: { elementDescription: string, pageTitle: string, selector: string }): string {
  const { elementDescription, pageTitle, selector } = params
  const rawId = `${elementDescription}::${pageTitle}::${selector}`
  const hash = Buffer.from(rawId).toString("base64")
  return hash
}

export function updateSelectorsCache(items: SelectorCacheItem[]): void {
  fs.writeFileSync(selectorsCacheFile, JSON.stringify(items, null, 2))
}

export function updateSelectorCacheItem(id: string, updates: Partial<SelectorCacheItem>): void {
  const selectors = getSelectorsFromCache()
  const index = selectors.findIndex(item => item.id === id)
  if (index !== -1) {
    selectors[index] = { ...selectors[index], ...updates, updatedAt: new Date().toISOString() }
    updateSelectorsCache(selectors)
  } else {
    throw new Error(`Selector cache item with id ${id} not found.`)
  }
}

export function addSelectorCacheItem(params: { elementDescription: string, pageTitle: string, selector: string, working: boolean }): void {
  const { elementDescription, pageTitle, selector, working } = params
  const selectors = getSelectorsFromCache()
  const id = generateSelectorCacheItemId({ elementDescription, pageTitle, selector })
  if (selectors.find(item => item.id === id)) {
    throw new Error(`Selector cache item with id ${id} already exists.`)
  }
  const newItem: SelectorCacheItem = {
    id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    elementDescription,
    pageTitle,
    selector,
    working
  }
  selectors.push(newItem)
  updateSelectorsCache(selectors)
}