import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ElectionYear, PARTIES } from '../types';

interface TurkeyMapProps {
  electionData: ElectionYear;
  onProvinceClick: (provinceId: number) => void;
}

// Basit il merkez koordinatları (plaka kodu → [lat, lon])
const PROVINCE_COORDS: Record<number, [number, number]> = {
  1: [37.00, 35.32], 2: [37.76, 38.28], 3: [38.75, 30.54], 4: [39.72, 43.05],
  5: [40.65, 35.83], 6: [39.93, 32.86], 7: [36.90, 30.69], 8: [41.18, 41.82],
  9: [37.85, 27.84], 10: [39.65, 27.89], 11: [40.14, 29.98], 12: [38.88, 40.50],
  13: [38.40, 42.12], 14: [40.74, 31.61], 15: [37.72, 30.29], 16: [40.19, 29.06],
  17: [40.15, 26.41], 18: [40.60, 33.62], 19: [40.55, 34.96], 20: [37.77, 29.09],
  21: [37.91, 40.22], 22: [41.68, 26.56], 23: [38.67, 39.22], 24: [39.75, 39.49],
  25: [39.91, 41.27], 26: [39.78, 30.52], 27: [37.06, 37.38], 28: [40.92, 38.39],
  29: [40.46, 39.48], 30: [37.57, 43.73], 31: [36.40, 36.34], 32: [37.76, 30.55],
  33: [36.80, 34.64], 34: [41.01, 28.96], 35: [38.42, 27.14], 36: [40.61, 43.09],
  37: [41.38, 33.78], 38: [38.73, 35.49], 39: [41.74, 27.22], 40: [39.15, 34.16],
  41: [40.77, 29.94], 42: [37.87, 32.49], 43: [39.42, 29.98], 44: [38.35, 38.31],
  45: [38.61, 27.43], 46: [37.58, 36.94], 47: [37.32, 40.73], 48: [37.21, 28.36],
  49: [38.75, 41.49], 50: [38.62, 34.72], 51: [37.97, 34.68], 52: [40.98, 37.88],
  53: [41.02, 40.52], 54: [40.69, 30.43], 55: [41.29, 36.33], 56: [37.93, 41.94],
  57: [42.03, 35.15], 58: [39.75, 37.02], 59: [41.44, 27.92], 60: [40.31, 36.55],
  61: [41.00, 39.72], 62: [39.11, 39.55], 63: [37.16, 38.79], 64: [38.68, 29.40],
  65: [38.49, 43.38], 66: [39.82, 34.80], 67: [41.45, 31.79], 68: [38.37, 34.03],
  69: [40.26, 40.23], 70: [37.18, 33.22], 71: [39.85, 33.51], 72: [37.88, 41.13],
  73: [37.52, 42.46], 74: [41.64, 32.34], 75: [41.11, 42.70], 76: [39.92, 44.04],
  77: [40.66, 29.27], 78: [41.20, 32.62], 79: [36.72, 37.12], 80: [37.21, 36.17],
  81: [40.84, 31.16],
};

const PROVINCE_NAMES: Record<number, string> = {
  1: 'Adana', 2: 'Adıyaman', 3: 'Afyonkarahisar', 4: 'Ağrı', 5: 'Amasya',
  6: 'Ankara', 7: 'Antalya', 8: 'Artvin', 9: 'Aydın', 10: 'Balıkesir',
  11: 'Bilecik', 12: 'Bingöl', 13: 'Bitlis', 14: 'Bolu', 15: 'Burdur',
  16: 'Bursa', 17: 'Çanakkale', 18: 'Çankırı', 19: 'Çorum', 20: 'Denizli',
  21: 'Diyarbakır', 22: 'Edirne', 23: 'Elazığ', 24: 'Erzincan', 25: 'Erzurum',
  26: 'Eskişehir', 27: 'Gaziantep', 28: 'Giresun', 29: 'Gümüşhane', 30: 'Hakkari',
  31: 'Hatay', 32: 'Isparta', 33: 'Mersin', 34: 'İstanbul', 35: 'İzmir',
  36: 'Kars', 37: 'Kastamonu', 38: 'Kayseri', 39: 'Kırklareli', 40: 'Kırşehir',
  41: 'Kocaeli', 42: 'Konya', 43: 'Kütahya', 44: 'Malatya', 45: 'Manisa',
  46: 'Kahramanmaraş', 47: 'Mardin', 48: 'Muğla', 49: 'Muş', 50: 'Nevşehir',
  51: 'Niğde', 52: 'Ordu', 53: 'Rize', 54: 'Sakarya', 55: 'Samsun',
  56: 'Siirt', 57: 'Sinop', 58: 'Sivas', 59: 'Tekirdağ', 60: 'Tokat',
  61: 'Trabzon', 62: 'Tunceli', 63: 'Şanlıurfa', 64: 'Uşak', 65: 'Van',
  66: 'Yozgat', 67: 'Zonguldak', 68: 'Aksaray', 69: 'Bayburt', 70: 'Karaman',
  71: 'Kırıkkale', 72: 'Batman', 73: 'Şırnak', 74: 'Bartın', 75: 'Ardahan',
  76: 'Iğdır', 77: 'Yalova', 78: 'Karabük', 79: 'Kilis', 80: 'Osmaniye', 81: 'Düzce',
};

export const TurkeyMap: React.FC<TurkeyMapProps> = ({ electionData, onProvinceClick }) => {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; text: string } | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapRef.current = L.map(containerRef.current, {
      center: [39.0, 35.5],
      zoom: 6,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      maxZoom: 10,
    }).addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Önceki marker'ları kaldır
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    // Harita verisi ile marker'lar oluştur
    const provinceMap = new Map(electionData.provinces.map(p => [p.provinceId, p]));

    for (let id = 1; id <= 81; id++) {
      const coords = PROVINCE_COORDS[id];
      if (!coords) continue;

      const province = provinceMap.get(id);
      const winner = province?.winner ?? 'AKP';
      const color = PARTIES[winner]?.color ?? '#888';
      const name = PROVINCE_NAMES[id] ?? `İl ${id}`;

      const marker = L.circleMarker(coords, {
        radius: 12,
        fillColor: color,
        color: '#fff',
        weight: 1.5,
        opacity: 0.9,
        fillOpacity: 0.85,
      });

      marker.on('mouseover', (e) => {
        marker.setStyle({ radius: 16, weight: 2.5, fillOpacity: 1 });
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (containerRect) {
          setTooltip({
            x: e.originalEvent.clientX - containerRect.left + 10,
            y: e.originalEvent.clientY - containerRect.top - 40,
            text: `${name} — ${winner} (${province?.winnerPercentage?.toFixed(1) ?? '?'}%)`
          });
        }
      });

      marker.on('mouseout', () => {
        marker.setStyle({ radius: 12, weight: 1.5, fillOpacity: 0.85 });
        setTooltip(null);
      });

      marker.on('click', () => {
        onProvinceClick(id);
      });

      marker.addTo(mapRef.current!);
      markersRef.current.push(marker);
    }
  }, [electionData, onProvinceClick]);

  return (
    <div className="map-container">
      <div ref={containerRef} className="leaflet-map" />
      {tooltip && (
        <div
          className="map-tooltip"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
};
