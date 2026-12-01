export type LatLng = { latitude: number; longitude: number };

/**
 * 두 위치 사이의 거리(미터).
 */
export function distanceInMeters(a: LatLng, b: LatLng): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) *
      Math.cos(toRad(b.latitude)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * 안전을 위해 정확한 거리 대신 대략적인 거리만 보여줌.
 * 1km 미만은 50m 단위, 그 이상은 0.1km 단위.
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `약 ${Math.max(50, Math.round(meters / 50) * 50)}m`;
  return `약 ${(meters / 1000).toFixed(1)}km`;
}

export function formatRadius(meters: number): string {
  return meters < 1000 ? `${meters}m` : `${meters / 1000}km`;
}
