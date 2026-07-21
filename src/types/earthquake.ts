export interface Earthquake {
  id: string;
  title: string;
  magnitude: number;
  location: string;
  time: string;
  coordinates: {
    longitude: number;
    latitude: number;
  };
  depth?: number;
  url?: string;
}

export interface EarthquakeResponse {
  features: Earthquake[];
  metadata: {
    title: string;
    status: number;
    generated: number;
    url: string;
    count: number;
  };
}