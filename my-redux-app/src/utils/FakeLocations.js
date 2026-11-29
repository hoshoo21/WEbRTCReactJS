export function generateGlobalFakeLocations(
    count = 10,
    center = { lat: 54.00366, lng: -2.547855 }, // Central Britain
    radiusKm = 20038 // Covers the entire globe
  ) {
    const EARTH_RADIUS_KM = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const toDeg = (rad) => (rad * 180) / Math.PI;
  
    const lat1 = toRad(center.lat);
    const lng1 = toRad(center.lng);
  
    // Clamp angular distance to pi (whole globe) if radiusKm >= half circumference
    const maxAngularDist = Math.min(radiusKm / EARTH_RADIUS_KM, Math.PI);
  
    // Uniform distribution over spherical cap: cos(theta) is linear in [cos(maxAngularDist), 1]
    const cosMin = Math.cos(maxAngularDist);
  
    const results = [];
    for (let i = 1; i <= count; i++) {
      const cosDist = cosMin + Math.random() * (1 - cosMin);
      const angularDist = Math.acos(cosDist);
      const bearing = Math.random() * 2 * Math.PI;
  
      const sinLat1 = Math.sin(lat1);
      const cosLat1 = Math.cos(lat1);
      const sinDist = Math.sin(angularDist);
      const cosDistVal = Math.cos(angularDist);
  
      const lat2 = Math.asin(sinLat1 * cosDistVal + cosLat1 * sinDist * Math.cos(bearing));
      const lng2 =
        lng1 +
        Math.atan2(
          Math.sin(bearing) * sinDist * cosLat1,
          cosDistVal - sinLat1 * Math.sin(lat2)
        );
  
      // Normalize longitude into [-180, 180]
      const normalizedLng = ((((toDeg(lng2) + 180) % 360) + 360) % 360) - 180;
  
      results.push({
        id: `global-${String(i).padStart(3, '0')}`,
        name: `Global Pin ${i}`,
        originCenter: "Britain",
        radiusKm,
        lat: Number(toDeg(lat2).toFixed(6)),
        lng: Number(normalizedLng.toFixed(6)),
        accuracy: Math.floor(Math.random() * 25) + 5,
        timestamp: Date.now(),
      });
    }
  
    return results;
  }
  