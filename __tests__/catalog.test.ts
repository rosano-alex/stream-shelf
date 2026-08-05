import { CatalogError, NotFoundError, createCatalogService } from '../src/api/catalog';

const instantService = (failureRate = 0) =>
  createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate });

describe('catalog service', () => {
  it('returns the three required rails in order', async () => {
    const rails = await instantService().fetchRails();

    expect(rails.map((rail) => rail.title)).toEqual([
      'Marvel Movies',
      'James Bond Movies',
      'Harry Potter Movies',
    ]);
    for (const rail of rails) {
      expect(rail.movies.length).toBeGreaterThanOrEqual(8);
    }
  });

  it('returns movies with complete display metadata', async () => {
    const rails = await instantService().fetchRails();

    for (const movie of rails.flatMap((rail) => rail.movies)) {
      expect(movie.id).toBeTruthy();
      expect(movie.title).toBeTruthy();
      expect(movie.posterUrl).toMatch(/^https:\/\//);
      expect(movie.previewUrl).toMatch(/^https:\/\/.+\.mp4$/);
      expect(movie.imdbId).toMatch(/^tt\d+$/);
      expect(movie.description.length).toBeGreaterThan(40);
      expect(movie.year).toBeGreaterThan(1950);
      expect(movie.runtimeMinutes).toBeGreaterThan(60);
    }
  });

  it('does not resolve before the simulated latency has elapsed', async () => {
    jest.useFakeTimers();
    try {
      const service = createCatalogService({
        minDelayMs: 800,
        maxDelayMs: 800,
        failureRate: 0,
      });
      let resolved = false;
      const request = service.fetchRails().then(() => {
        resolved = true;
      });

      await jest.advanceTimersByTimeAsync(700);
      expect(resolved).toBe(false);

      await jest.advanceTimersByTimeAsync(200);
      await request;
      expect(resolved).toBe(true);
    } finally {
      jest.useRealTimers();
    }
  });

  it('fails with a retryable CatalogError when the network flakes', async () => {
    await expect(instantService(1).fetchRails()).rejects.toBeInstanceOf(CatalogError);
    await expect(instantService(1).fetchMovie('skyfall')).rejects.toBeInstanceOf(
      CatalogError,
    );
  });

  it('fetches a single movie by id and rejects unknown ids', async () => {
    const service = instantService();

    const movie = await service.fetchMovie('skyfall');
    expect(movie.title).toBe('Skyfall');
    expect(movie.railId).toBe('bond');

    await expect(service.fetchMovie('does-not-exist')).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });

  it('hands out copies so callers cannot corrupt the catalog', async () => {
    const service = instantService();
    const first = await service.fetchRails();
    first[0].movies.pop();

    const second = await service.fetchRails();
    expect(second[0].movies.length).toBe(10);
  });
});
