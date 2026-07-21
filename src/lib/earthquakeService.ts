import { Earthquake } from '@/types/earthquake';

const USGS_API_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson';

export async function fetchEarthquakes(): Promise<Earthquake[]> {
  try {
    const response = await fetch(USGS_API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: any = await response.json();
    
    // Transform the data to our format
    return data.features.map((feature: any) => ({
      id: feature.id,
      title: feature.properties.title,
      magnitude: feature.properties.mag,
      location: feature.properties.place,
      time: new Date(feature.properties.time).toISOString(),
      coordinates: {
        longitude: feature.geometry.coordinates[0],
        latitude: feature.geometry.coordinates[1]
      },
      depth: feature.geometry.coordinates[2] || null
    }));
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    throw error;
  }
}

export async function fetchEarthquakesByMagnitude(minMagnitude: number): Promise<Earthquake[]> {
  try {
    const response = await fetch(USGS_API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: any = await response.json();
    
    // Filter by magnitude and transform the data
    return data.features
      .filter((feature: any) => feature.properties.mag >= minMagnitude)
      .map((feature: any) => ({
        id: feature.id,
        title: feature.properties.title,
        magnitude: feature.properties.mag,
        location: feature.properties.place,
        time: new Date(feature.properties.time).toISOString(),
        coordinates: {
          longitude: feature.geometry.coordinates[0],
          latitude: feature.geometry.coordinates[1]
        },
        depth: feature.geometry.coordinates[2] || null
      }));
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    throw error;
  }
}