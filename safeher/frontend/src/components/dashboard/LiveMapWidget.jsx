import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import GlassCard from '../common/GlassCard';
import { MapPin } from 'lucide-react';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const LiveMapWidget = () => {
  // Mock current location
  const position = [40.7128, -74.0060];
  
  // Mock police stations
  const policeStations = [
    { id: 1, pos: [40.7150, -74.0100], name: "Precinct 1" },
    { id: 2, pos: [40.7090, -74.0010], name: "Precinct 2" }
  ];

  return (
    <GlassCard className="h-full flex flex-col p-0 overflow-hidden relative">
      <div className="p-4 absolute top-0 left-0 z-[1000] pointer-events-none w-full flex justify-between items-start">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/50 dark:border-slate-700/50 pointer-events-auto shadow-lg">
          <h2 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <MapPin size={16} className="text-primary" /> Live Location Tracking
          </h2>
          <p className="text-xs text-slate-500 mt-1">Accuracy: ~12 meters</p>
        </div>
      </div>
      
      <div className="flex-1 w-full relative z-0 min-h-[400px]">
        <MapContainer center={position} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%', zIndex: 0 }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" // Clean modern map style
          />
          
          {/* User Location */}
          <Marker position={position}>
            <Popup>
              You are here. <br /> SafeZone active.
            </Popup>
          </Marker>
          <Circle center={position} radius={400} pathOptions={{ fillColor: '#E11D48', color: '#E11D48', fillOpacity: 0.1 }} />

          {/* Police Stations */}
          {policeStations.map(station => (
            <Marker key={station.id} position={station.pos}>
              <Popup>
                {station.name} - Active Police Station
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </GlassCard>
  );
};

export default LiveMapWidget;
