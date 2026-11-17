import { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, TileLayer, Polygon, Tooltip, useMap } from "react-leaflet";
import { PROVINCES } from "../data/provinces";

const PATHS_URL = "https://www.emsifa.com/api-wilayah-indonesia/v2/paths";

function collectRings(node, output = []) {
  if (!Array.isArray(node)) return output;
  if (node.length > 2 && Array.isArray(node[0]) && typeof node[0][0] === "number") {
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
    if (firstRender.current) { firstRender.current = false; return; }
    map.flyTo([province.lat, province.lng], 6, { duration: 0.8 });
  }, [province, map]);
  return null;
}

export default function IndonesiaMap({ activeProvince, onSelect }) {
  const [shapes, setShapes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function loadProvincePaths() {
      setLoading(true);
      setError(false);
      const results = await Promise.allSettled(
        PROVINCES.map(async province => {
          const response = await fetch(`${PATHS_URL}/${province.id}.json`);
          if (!response.ok) throw new Error(`Gagal memuat ${province.name}`);
          const json = await response.json();
          return [province.id, collectRings(json?.data?.path)];
        })
      );
      if (cancelled) return;
      const next = {};
      let success = 0;
      results.forEach((result, index) => {
        if (result.status === "fulfilled" && result.value[1].length) {
          next[result.value[0]] = result.value[1];
          success += 1;
        }
      });
      setShapes(next);
      setLoading(false);
      setError(success === 0);
    }
    loadProvincePaths();
    return () => { cancelled = true; };
  }, []);

  const active = useMemo(
    () => PROVINCES.find(p => p.id === activeProvince),
    [activeProvince]
  );

  return (
    <div className="map-frame">
      <div className="map-status">
        <span className="map-status-dot" />
        {loading ? "Menyiapkan peta 38 provinsi..." : error ? "Peta wilayah tidak dapat dimuat" : `${Object.keys(shapes).length} wilayah berhasil dimuat`}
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
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {PROVINCES.map(province => {
          const rings = shapes[province.id] || [];
          const selected = province.id === activeProvince;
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
              eventHandlers={{ click: () => onSelect(province.id) }}
            >
              <Tooltip sticky>{province.name}</Tooltip>
            </Polygon>
          ));
        })}
        <FocusProvince province={active} />
      </MapContainer>
      {error && (
        <div className="map-fallback">
          Peta membutuhkan koneksi internet untuk mengambil batas wilayah. Kamu tetap bisa memilih provinsi dari daftar di samping.
        </div>
      )}
      <div className="map-attribution-note">Peta batas administrasi · pilih salah satu wilayah</div>
    </div>
  );
}