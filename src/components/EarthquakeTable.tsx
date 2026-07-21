'use client';

import { useState, useEffect } from 'react';
import { Earthquake } from '@/types/earthquake';
import { fetchEarthquakes } from '@/lib/earthquakeService';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export function EarthquakeTable() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEarthquakes = async () => {
      try {
        const data = await fetchEarthquakes();
        setEarthquakes(data);
        setLoading(false);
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

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Magnitude</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Depth</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {earthquakes.map((quake) => (
            <TableRow key={quake.id}>
              <TableCell className="font-medium">{quake.magnitude}</TableCell>
              <TableCell>{quake.location}</TableCell>
              <TableCell>
                {new Date(quake.time).toLocaleString()}
              </TableCell>
              <TableCell>
                {quake.depth ? `${quake.depth} km` : 'N/A'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}