"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Custom marker icon (Leaflet default icons break with bundlers)
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapProperty {
  name: string;
  city: string;
  slug: string;
  lat: number;
  lng: number;
  address?: string;
}

export default function PropertyMap({
  properties,
}: {
  properties: MapProperty[];
}) {
  // Center on Portland metro, zoom to fit all properties
  const center: [number, number] = [45.42, -122.7];

  return (
    <MapContainer
      center={center}
      zoom={9}
      scrollWheelZoom={false}
      className="w-full h-[300px] md:h-[450px]"
      style={{ zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {properties.map((property) => (
        <Marker
          key={property.slug}
          position={[property.lat, property.lng]}
          icon={markerIcon}
        >
          <Popup>
            <div className="text-sm">
              <strong>{property.name}</strong>
              <br />
              {property.address && (
                <>
                  {property.address}
                  <br />
                </>
              )}
              {property.city}, OR
              <br />
              <a
                href={`/properties/${property.slug}`}
                className="text-blue-600 hover:underline mt-1 inline-block"
              >
                View Details
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
