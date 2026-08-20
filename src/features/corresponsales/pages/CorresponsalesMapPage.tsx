import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './CorresponsalesMapPage.css';

export const CorresponsalesMapPage: React.FC = () => {
  const navigate = useNavigate();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (mapContainerRef.current) {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      const L = (window as any).L;
      if (!L) {
        console.error('Leaflet no está cargado en window');
        return;
      }

      const cLat = 3.4516;
      const cLon = -76.5320;
      const map = L.map(mapContainerRef.current).setView([cLat, cLon], 13);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      }).addTo(map);

      const customIcon = new L.Icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      const userIcon = new L.Icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      L.marker([cLat, cLon], { icon: userIcon })
        .addTo(map)
        .bindPopup('<b>📍 Estás aquí (Cali Centro)</b>')
        .openPopup();

      const corresponsales = [
        { lat: 3.4510, lon: -76.5300, dir: 'Cl. 15 #5-23', name: 'Efecty Cali Centro' },
        { lat: 3.4385, lon: -76.5415, dir: 'Av. Roosevelt #34-12', name: 'Efecty San Fernando' },
        { lat: 3.4650, lon: -76.5180, dir: 'Av. 6N #38N-50', name: 'Efecty Chipichape' },
        { lat: 3.4190, lon: -76.5350, dir: 'Cra. 66 #11-40', name: 'Efecty Limonar' },
      ];

      corresponsales.forEach(c => {
        L.marker([c.lat, c.lon], { icon: customIcon })
          .addTo(map)
          .bindPopup(`<b>🏢 ${c.name}</b><br>${c.dir}<br><small>Lunes-Sábado: 8:00 AM - 7:00 PM</small>`);
      });
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="flow-inner-layout animate-slide-up">
          <div className="flow-header">
            <button className="back-arrow-btn" onClick={() => navigate('/dashboard/pagar-cuota')}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" width="20" height="20">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div className="flow-header-titles">
              <span>Puntos de Pago Cercanos</span>
            </div>
          </div>

          <div className="flow-content-area" style={{ padding: 0 }}>
            <div className="map-view-layout-card">
              <h2 className="map-view-heading-title">
                Puedes realizar tus pagos en corresponsales Efecty y oficinas del Banco W cerca de ti.
              </h2>
              
              <div id="map" ref={mapContainerRef} className="leaflet-map-element-container"></div>

              <div className="map-bottom-info-box">
                <div className="bullet-info-item">
                  <span className="bullet-dot bg-red"></span>
                  <span>Tu ubicación actual</span>
                </div>
                <div className="bullet-info-item">
                  <span className="bullet-dot bg-blue"></span>
                  <span>Puntos Efecty / Banco W habilitados</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
