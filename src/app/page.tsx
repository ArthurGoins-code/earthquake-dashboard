'use client';

import { EarthquakeTable } from '@/components/EarthquakeTable';
import { EarthquakeMap } from '@/components/EarthquakeMap';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Earthquake Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Real-time earthquake monitoring using USGS data
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Earthquake Map</CardTitle>
            <CardDescription>
              Interactive map showing recent earthquakes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EarthquakeMap />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Earthquakes</CardTitle>
            <CardDescription>
              Table view of latest earthquake data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EarthquakeTable />
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Earthquake Statistics</CardTitle>
          <CardDescription>
            Overview of recent seismic activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold">Total Quakes</h3>
              <p className="text-2xl font-bold">12</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold">Avg Magnitude</h3>
              <p className="text-2xl font-bold">4.2</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-semibold">Max Magnitude</h3>
              <p className="text-2xl font-bold">6.8</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold">Last Updated</h3>
              <p className="text-2xl font-bold">Now</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button variant="outline" size="lg">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh Data
        </Button>
      </div>
    </div>
  );
}