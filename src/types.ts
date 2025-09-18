export type SelectorCacheItem = {
    id: string;
    createdAt: string;
    updatedAt: string;
    elementDescription: string;
    pageTitle: string;
    selector: string;
    working: boolean;
}

export type OllamaSelectorResponse = {
  model: string
  response: string
  done: boolean
}