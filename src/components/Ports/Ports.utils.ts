type Bounds = { west: number; east: number; south: number; north: number };

export function chartPosition([lat, lon]: [number, number], b: Bounds) {
  return {
    left: ((lon - b.west) / (b.east - b.west)) * 100 + "%",
    top: ((b.north - lat) / (b.north - b.south)) * 100 + "%",
  };
}
