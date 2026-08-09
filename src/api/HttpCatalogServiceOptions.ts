export interface HttpCatalogServiceOptions {
  baseUrl?: string;
  /** Injectable for tests. */
  fetchFn?: typeof fetch;
}
