export class CatalogError extends Error {
  readonly retryable = true;

  constructor(message = 'The catalog service is unavailable. Please try again.') {
    super(message);
    this.name = 'CatalogError';
  }
}
