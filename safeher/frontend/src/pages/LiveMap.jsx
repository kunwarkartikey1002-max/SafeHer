import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import useGeolocation from '../hooks/useGeolocation';
import { useSocket } from '../context/SocketContext';
import GlassCard from '../components/common/GlassCard';
import { Navigation, ShieldAlert, AlertTriangle } from 'lucide-react';
import L from 'leaflet';

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Component to dynamically pan the map to the user's location
const RecenterAutomatically = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], map.getZoom(), { animate: true, duration: 1.5 });
  }, [lat, lng, map]);
  return null;
};

const LiveMap = () => {
  const location = useGeolocation();
  const socket = useSocket();
  const [trail, setTrail] = useState([]);
  
  // Mock nearest police station assigned to an active SOS
  const assignedPoliceStation = { lat: location.coordinates.lat + 0.005, lng: location.coordinates.lng + 0.005 };

  useEffect(() => {
    if (location.loaded && !location.error) {
      const { lat, lng } = location.coordinates;
      
      // Update trail history for drawing route
      setTrail((prev) => [...prev, [lat, lng]]);
      
      // Emit live location over sockets to the backend
      if (socket) {
        socket.emit('update_live_location', {
          userId: 'mock_user_123', // In real app, from Auth context
          coordinates: [lng, lat]
        });
      }
    }
  }, [location.coordinates.lat, location.coordinates.lng, socket, location.loaded, location.error]);

  const isTracking = location.loaded && !location.error;

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Live Tracking</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">High-precision GPS active. Broadcasting to network.</p>
        </div>
        
        {location.error && (
          <div className="flex items-center gap-2 text-red-500 bg-red-100 dark:bg-red-900/30 px-4 py-2 rounded-xl">
            <AlertTriangle size={18} />
            <span className="text-sm font-semibold">{location.error.message}</span>
          </div>
        )}
      </div>

      <GlassCard className="flex-1 p-0 overflow-hidden relative border-primary/20 shadow-primary/5">
        {/* Floating status overlay */}
        <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2">
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${isTracking ? 'bg-success animate-pulse' : 'bg-slate-400'}`}></div>
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Status</p>
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                {isTracking ? 'GPS Locked & Broadcasting' : 'Acquiring Signal...'}
              </p>
            </div>
          </div>
          
          <div className="bg-primary/90 text-white backdrop-blur-md px-4 py-3 rounded-xl shadow-xl shadow-primary/20 flex items-center gap-3">
             <ShieldAlert size={20} />
             <div>
               <p className="text-xs font-medium uppercase tracking-wider opacity-80">Nearest Dispatch</p>
               <p className="text-sm font-bold">Precinct 1 (1.2 mi)</p>
             </div>
          </div>
        </div>

        <MapContainer 
          center={[location.coordinates.lat, location.coordinates.lng]} 
          zoom={15} 
          style={{ height: '100%', width: '100%', zIndex: 0 }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          
          {isTracking && (
            <>
              <RecenterAutomatically lat={location.coordinates.lat} lng={location.coordinates.lng} />
              
              {/* User location dot */}
              <Marker position={[location.coordinates.lat, location.coordinates.lng]}>
                <Popup>You are here. Broadcasting live.</Popup>
              </Marker>
              
              {/* Safezone Radius */}
              <Circle 
                center={[location.coordinates.lat, location.coordinates.lng]} 
                radius={200} 
                pathOptions={{ fillColor: '#4F46E5', color: '#4F46E5', fillOpacity: 0.1, weight: 1 }} 
              />

              {/* Police Station Marker */}
              <Marker position={[assignedPoliceStation.lat, assignedPoliceStation.lng]}>
                <Popup>Assigned Police Unit</Popup>
              </Marker>
              
              {/* Route line to police station (simulated route) */}
              <Polyline 
                positions={[[location.coordinates.lat, location.coordinates.lng], [assignedPoliceStation.lat, assignedPoliceStation.lng]]} 
                pathOptions={{ color: '#E11D48', dashArray: '5, 10', weight: 3 }} 
              />

              {/* Trail of where user has been */}
              {trail.length > 1 && (
                <Polyline 
                  positions={trail} 
                  pathOptions={{ color: '#10B981', weight: 4, opacity: 0.7 }} 
                />
              )}
            </>
          )}
        </MapContainer>
      </GlassCard>
    </div>
  );
};

export default LiveMap;
