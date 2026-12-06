export interface AreaGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type AreaGeometryField = keyof AreaGeometry;

export const MIN_AREA_SIZE = 0.01;

interface NumericRange {
  min: number;
  max: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function normalizeGeometry(geometry: AreaGeometry): AreaGeometry {
  const width = clamp(Number.isFinite(geometry.width) ? geometry.width : MIN_AREA_SIZE, MIN_AREA_SIZE, 100);
  const height = clamp(Number.isFinite(geometry.height) ? geometry.height : MIN_AREA_SIZE, MIN_AREA_SIZE, 100);

  return {
    x: clamp(Number.isFinite(geometry.x) ? geometry.x : 0, 0, 100 - width),
    y: clamp(Number.isFinite(geometry.y) ? geometry.y : 0, 0, 100 - height),
    width,
    height,
  };
}

export function getAreaGeometryRange(geometry: AreaGeometry, field: AreaGeometryField): NumericRange {
  const normalized = normalizeGeometry(geometry);

  switch (field) {
    case 'x':
      return { min: 0, max: 100 - normalized.width };
    case 'y':
      return { min: 0, max: 100 - normalized.height };
    case 'width':
      return { min: MIN_AREA_SIZE, max: 100 - normalized.x };
    case 'height':
      return { min: MIN_AREA_SIZE, max: 100 - normalized.y };
  }
}

export function updateAreaGeometry(
  geometry: AreaGeometry,
  field: AreaGeometryField,
  value: number,
): AreaGeometry {
  const normalized = normalizeGeometry(geometry);
  if (!Number.isFinite(value)) return normalized;

  const { min, max } = getAreaGeometryRange(normalized, field);
  return { ...normalized, [field]: clamp(value, min, max) };
}
