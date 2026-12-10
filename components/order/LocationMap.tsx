'use client';

import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Bach el pin yodh'har (Leaflet mouch mrigel m3a Next.js direct)
const customIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface LocationMapProps {
  initialPos: { lat: number; lng: number } | null;
  onLocationChange: (lat: number, lng: number) => void;
}

const DEFAULT_MAP_POSITION = { lat: 36.8065, lng: 10.1815 };

function LocationMarker({ initialPos, onLocationChange }: LocationMapProps) {
  useMapEvents({
    click(e) {
      onLocationChange(e.latlng.lat, e.latlng.lng);
    },
  });

  if (!initialPos) return null;

  return <Marker
    position={initialPos}
    icon={customIcon}
    draggable
    eventHandlers={{
      dragend(e) {
        const position = e.target.getLatLng();
        onLocationChange(position.lat, position.lng);
      },
    }}
  />;
}

export default function LocationMap(props: LocationMapProps) {
  return (
    <div className="h-64 w-full overflow-hidden rounded-xl border border-white/10">
      <MapContainer
        center={props.initialPos ?? DEFAULT_MAP_POSITION}
        zoom={13}
        scrollWheelZoom
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker {...props} />
      </MapContainer>
    </div>
  );
}