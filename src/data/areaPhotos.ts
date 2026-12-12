// 3 real job photos per service-area card/page, rotated for variety.
// Photos are NOT tied to a town (we don't know where each was taken):
// captions and alt text describe the job only, never a location.
import type { Photo } from "./photos";
import { REAL_PHOTOS } from "./jobPhotos";
import { AREAS } from "./areas";

// Skip van/workshop shots as hero images; keep door and lock jobs first.
const POOL = REAL_PHOTOS.filter((p) => !/van|workbench|machine|organizers/.test(p.src));

export const AREA_PHOTOS: Record<string, Photo[]> = Object.fromEntries(
  AREAS.map((a, i) => [a.slug, [0, 1, 2].map((k) => POOL[(i * 3 + k) % POOL.length])]),
);
