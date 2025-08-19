export type PaginationQuery = {
  skip?: number;
  take?: number;
};

export const filterPaginationQuery = (query?: PaginationQuery): PaginationQuery | undefined => {
  if (!query) return undefined;
  const validKeys = ['skip', 'take'];
  const parsedQuery: PaginationQuery = {};

  for (const key of Object.keys(query)) {
    if (!validKeys.includes(key)) {
      continue;
    }
    const pKey = key as keyof PaginationQuery;
    parsedQuery[pKey] = Number(query[pKey]);
  }
  return parsedQuery;
};