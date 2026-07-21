# Earthquake Dashboard

A real-time earthquake monitoring dashboard built with Next.js, shadcn/ui, and Leaflet for map visualization.

## Features

- Real-time earthquake data from USGS API
- Interactive world map showing recent earthquakes
- Tabular view of earthquake details
- Responsive design using Tailwind CSS
- Clean UI components from shadcn/ui

## Data Source

This dashboard uses the [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/) data feed:
- API: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

- `src/components/` - Reusable UI components
- `src/lib/earthquakeService.ts` - Data fetching logic
- `src/types/earthquake.ts` - TypeScript interfaces for earthquake data
- `src/app/page.tsx` - Main dashboard page
- `src/app/api/earthquakes/route.ts` - API endpoint for earthquake data

## Dependencies

- Next.js 14+
- React Leaflet for map visualization
- shadcn/ui components
- Tailwind CSS