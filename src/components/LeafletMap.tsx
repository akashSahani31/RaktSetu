import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface MapMarkerItem {
  id: string;
  title: string;
  subtitle: string;
  lat: number;
  lng: number;
  badge?: string;
  type?: 'facility' | 'donor' | 'user';
  onSelect?: () => void;
}

interface LeafletMapProps {
  markers: MapMarkerItem[];
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  onSelectMarker?: (id: string) => void;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({
  markers,
  center = [20.5937, 78.9629],
  zoom = 5,
  heightClass = 'h-[420px]',
  onSelectMarker,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;
    layerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    const bounds: [number, number][] = [];

    markers.forEach((m) => {
      bounds.push([m.lat, m.lng]);
      const color =
        m.type === 'user' ? '#38BDF8' : m.type === 'donor' ? '#FF8FA3' : '#FF355E';

      const icon = L.divIcon({
        className: 'raktsetu-marker',
        html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:28px;height:28px;">
          <span style="position:absolute;inset:0;border-radius:999px;background:${color};opacity:0.28;"></span>
          <span style="width:13px;height:13px;border-radius:999px;background:${color};border:2px solid #fff;box-shadow:0 0 12px ${color};"></span>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([m.lat, m.lng], { icon }).addTo(layer);

      const popupHtml = `
        <div style="min-width:190px;padding:2px;">
          ${m.badge ? `<div style="font-size:10px;font-weight:700;color:#FF8FA3;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">${m.badge}</div>` : ''}
          <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:3px;">${m.title}</div>
          <div style="font-size:11px;color:#B4B4C2;line-height:1.4;">${m.subtitle}</div>
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        onSelectMarker?.(m.id);
        m.onSelect?.();
      });
    });

    if (bounds.length === 1) {
      map.flyTo(bounds[0], 13, { duration: 0.7 });
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }
  }, [markers, onSelectMarker]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D13] ${heightClass}`}
    >
      <div ref={containerRef} className="h-full w-full" />
      <div className="pointer-events-none absolute bottom-3 left-3 z-[400] flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090D]/85 px-2.5 py-1 text-[10px] font-medium text-white/85 backdrop-blur-md border border-white/10">
          <span className="h-2 w-2 rounded-full bg-[#FF355E]" /> Facility / Blood Bank
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090D]/85 px-2.5 py-1 text-[10px] font-medium text-white/85 backdrop-blur-md border border-white/10">
          <span className="h-2 w-2 rounded-full bg-[#FF8FA3]" /> Potential Donor Area
        </span>
      </div>
    </div>
  );
};
