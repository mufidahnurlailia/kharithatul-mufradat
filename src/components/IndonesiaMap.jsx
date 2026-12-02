import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polygon,
  CircleMarker,
  Tooltip,
  useMap
} from "react-leaflet";
import { PROVINCES } from "../data/provinces";

const PATHS_URL =
  "https://www.emsifa.com/api-wilayah-indonesia/v2/paths";

function collectRings(node, output = []) {
  if (!Array.isArray(node)) return output;

  if (
    node.length > 2 &&
    Array.isArray(node[0]) &&
    typeof node[0][0] === "number"
  ) {
    output.push(node.map(([lat, lng]) => [lat, lng]));
    return output;
  }

  node.forEach(child => collectRings(child, output));
  return output;
}

function FocusProvince({ province }) {
  const map = useMap();
  const firstRender = useRef(true);

  useEffect(() => {
    if (!province) return;

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    map.flyTo([province.lat, province.lng], 6, {
      duration: 0.8
    });
  }, [province, map]);

  return null;
}

export default function IndonesiaMap({
  activeProvince,
  onSelect
}) {
  const [shapes, setShapes] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const timer = setTimeout(() => {
      controller.abort();
    }, 8000);

    async function loadProvincePaths() {
      const results = await Promise.allSettled(
        PROVINCES.map(async province => {
          const response = await fetch(
            `${PATHS_URL}/${province.id}.json`,
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error("Gagal memuat wilayah");
          }

          const json = await response.json();

          return [
            province.id,
            collectRings(json?.data?.path)
          ];
        })
      );

      clearTimeout(timer);

      if (cancelled) return;

      const next = {};

      results.forEach(result => {
        if (
          result.status === "fulfilled" &&
          result.value[1].length
        ) {
          next[result.value[0]] = result.value[1];
        }
      });

      setShapes(next);
      setLoading(false);
    }

    loadProvincePaths();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const active = PROVINCES.find(
    p => p.id === activeProvince
  );

  return (
    <div className="map-frame">
      <div className="map-status">
        <span className="map-status-dot" />
        {loading
          ? "Menyiapkan batas wilayah..."
          : "Peta interaktif 38 provinsi"}
      </div>

      <MapContainer
        center={[-2.5, 118]}
        zoom={4}
        minZoom={3}
        maxZoom={8}
        scrollWheelZoom={true}
        zoomControl={true}
        className="indonesia-map"
      >
        <TileLayer
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

        {PROVINCES.map(province => {
          const rings = shapes[province.id] || [];
          const selected =
            province.id === activeProvince;

          return rings.map((ring, index) => (
            <Polygon
              key={`${province.id}-${index}`}
              positions={ring}
              pathOptions={{
                color: selected ? "#a96332" : "#ffffff",
                weight: selected ? 2 : 1,
                fillColor: selected ? "#d99a63" : "#83a58b",
                fillOpacity: selected ? 0.88 : 0.66
              }}
              eventHandlers={{
                click: () => onSelect(province.id)
              }}
            >
              <Tooltip sticky>
                {province.name}
              </Tooltip>
            </Polygon>
          ));
        })}

        {PROVINCES.map(province => {
          const selected =
            province.id === activeProvince;

          return (
            <CircleMarker
              key={province.id}
              center={[province.lat, province.lng]}
              radius={selected ? 9 : 6}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: selected
                  ? "#d99a63"
                  : "#27734d",
                fillOpacity: 1
              }}
              eventHandlers={{
                click: () => onSelect(province.id)
              }}
            >
              <Tooltip direction="top">
                {province.name}
              </Tooltip>
            </CircleMarker>
          );
        })}

        <FocusProvince province={active} />
      </MapContainer>

      <div className="map-attribution-note">
        Klik titik atau wilayah provinsi untuk
        mempelajari mufradat Bahasa Arab.
      </div>
    </div>
  );
}
