import { NextResponse } from 'next/server';
import { fetchEarthquakes } from '@/lib/earthquakeService';

export async function GET() {
  try {
    const earthquakes = await fetchEarthquakes();
    return NextResponse.json(earthquakes);
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch earthquake data' },
      { status: 500 }
    );
  }
}