export class NotFoundError extends Error {
  readonly retryable = false;

  constructor(id: string) {
    super(`Movie "${id}" was not found in the catalog.`);
    this.name = 'NotFoundError';
  }
}
