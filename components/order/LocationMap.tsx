'use client';

import { useEffect, useState } from 'react';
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
  initialPos: { lat: number; lng: number };
  onLocationChange: (lat: number, lng: number) => void;
}

// Component bch n7arkou el pin
function LocationMarker({ initialPos, onLocationChange }: LocationMapProps) {
  const [position, setPosition] = useState(initialPos);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onLocationChange(e.latlng.lat, e.latlng.lng);
    },
  });

  return (
    <Marker
      position={position}
      icon={customIcon}
      draggable={true}
      eventHandlers={{
        dragend(e) {
          const marker = e.target;
          const pos = marker.getLatLng();
          setPosition(pos);
          onLocationChange(pos.lat, pos.lng);
        },
      }}
    />
  );
}

export default function LocationMap(props: LocationMapProps) {
  return (
    <div className="h-64 w-full overflow-hidden rounded-xl border border-white/10">
      <MapContainer
        center={props.initialPos}
        zoom={16}
        scrollWheelZoom={true}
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