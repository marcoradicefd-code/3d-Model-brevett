import type { Patent } from '../data/patents';

/**
 * Returns the { partId, name, description } props for a SelectablePart,
 * looked up from the patent's data. Falls back gracefully if a model
 * references a part id that isn't in the dataset (keeps the scene rendering).
 */
export function partProps(patent: Patent, partId: string) {
  const part = patent.parts.find((p) => p.id === partId);
  return {
    partId,
    name: part?.name ?? partId,
    description: part?.description ?? '',
  };
}
