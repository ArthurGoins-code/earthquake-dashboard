'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Earthquake } from '@/types/earthquake';
import { fetchEarthquakes } from '@/lib/earthquakeService';
import { LoadingSpinner } from '@/components/LoadingSpinner';

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

export function EarthquakeMap() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Initialize Leaflet marker icons only on client side
    const initLeafletIcons = () => {
      if (typeof window !== 'undefined') {
        try {
          // Import leaflet dynamically to avoid SSR issues
          const L = require('leaflet');
          delete (L.Icon.Default.prototype as any)._getIconUrl;
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
          });
        } catch (err) {
          console.error('Failed to initialize Leaflet icons:', err);
        }
      }
    };

    initLeafletIcons();

    const loadEarthquakes = async () => {
      try {
        const data = await fetchEarthquakes();
        setEarthquakes(data);
        setLoading(false);
        setMapLoaded(true);
      } catch (err) {
        setError('Failed to fetch earthquake data');
        setLoading(false);
      }
    };

    loadEarthquakes();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">{error}</div>;
  }

  // Get the center of the map based on the first earthquake
  const center = earthquakes.length > 0 
    ? [earthquakes[0].coordinates.latitude, earthquakes[0].coordinates.longitude] 
    : [39.8283, -98.5795]; // Center of USA

  return (
    <div className="h-[500px] rounded-lg overflow-hidden border">
      {mapLoaded ? (
        <MapContainer 
          center={center as [number, number]} 
          zoom={4} 
          style={{ height: '100%', width: '100%' }}
          className="rounded-lg"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {earthquakes.map((quake) => (
            <Marker 
              key={quake.id} 
              position={[quake.coordinates.latitude, quake.coordinates.longitude] as [number, number]}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold">{quake.title}</h3>
                  <p>Magnitude: {quake.magnitude}</p>
                  <p>Location: {quake.location}</p>
                  <p>Time: {new Date(quake.time).toLocaleString()}</p>
                  {quake.depth && <p>Depth: {quake.depth} km</p>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      ) : (
        <div className="h-full flex items-center justify-center">
          <p>Initializing map...</p>
        </div>
      )}
    </div>
  );
}