"use client";

import { useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import type { GeoJsonObject } from "geojson";
import type { EnrichedFeature } from "@/types/kml";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

export type MapViewProps = {
  features: EnrichedFeature[];
  selectedId?: string;
  onSelect: (feature: EnrichedFeature) => void;
};

const defaultCenter: [number, number] = [14.5995, 120.9842];

let iconsPrepared = false;
const setupLeafletIcons = () => {
  if (iconsPrepared || typeof window === "undefined") return;
  const proto = L.Icon.Default.prototype as unknown as { _getIconUrl?: () => string };
  if (proto && proto._getIconUrl) {
    delete proto._getIconUrl;
  }
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow
  });
  iconsPrepared = true;
};

setupLeafletIcons();

const BoundsController = ({ features }: { features: EnrichedFeature[] }) => {
  const map = useMap();
  const bounds = useMemo(() => {
    if (!features.length) return null;
    const collection: [number, number][] = [];
    features.forEach((feature) => {
      const geometry = feature.geometry;
      switch (geometry.type) {
        case "Point": {
          const [lon, lat] = geometry.coordinates;
          collection.push([lat, lon]);
          break;
        }
        case "LineString": {
          geometry.coordinates.forEach(([lon, lat]) => {
            collection.push([lat, lon]);
          });
          break;
        }
        case "Polygon": {
          geometry.coordinates.forEach((ring) => {
            ring.forEach(([lon, lat]) => {
              collection.push([lat, lon]);
            });
          });
          break;
        }
        default:
          break;
      }
    });
    if (collection.length === 0) return null;
    return L.latLngBounds(collection);
  }, [features]);

  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [24, 24] });
    }
  }, [bounds, map]);

  return null;
};

const geoJsonStyle = (selected: boolean) => ({
  color: selected ? "#dc2626" : "#2563eb",
  weight: selected ? 4 : 2,
  fillOpacity: selected ? 0.35 : 0.2,
  opacity: 0.8
});

const pointStyle = (selected: boolean): L.CircleMarkerOptions => ({
  radius: selected ? 9 : 6,
  color: selected ? "#dc2626" : "#2563eb",
  weight: 2,
  fillOpacity: 0.9,
  fillColor: selected ? "#dc2626" : "#2563eb",
  opacity: 1
});

export default function MapView({ features, selectedId, onSelect }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current && typeof window !== "undefined") {
      setupLeafletIcons();
    }
  }, []);

  return (
    <div className="h-[420px] overflow-hidden rounded-2xl border border-slate-200 shadow">
      <MapContainer
        center={defaultCenter}
        zoom={6}
        style={{ height: "100%", width: "100%" }}
        ref={(instance) => {
          mapRef.current = instance;
        }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <BoundsController features={features} />
        {features.map((feature) => (
          <GeoJSON
            key={feature.id ?? feature.properties.code ?? feature.properties.name}
            data={feature as unknown as GeoJsonObject}
            style={() => geoJsonStyle(feature.id === selectedId)}
            eventHandlers={{
              click: () => onSelect(feature)
            }}
            pointToLayer={(_, latlng) => L.circleMarker(latlng, pointStyle(feature.id === selectedId))}
          />
        ))}
      </MapContainer>
    </div>
  );
}
