import { useState, useEffect } from 'react';

const useGeolocation = (options = {}) => {
  const [location, setLocation] = useState({
    loaded: false,
    coordinates: { lat: 40.7128, lng: -74.0060 }, // Default NYC
    error: null,
  });

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setLocation((state) => ({
        ...state,
        loaded: true,
        error: { code: 0, message: "Geolocation not supported by this browser." },
      }));
      return;
    }

    const onSuccess = (pos) => {
      setLocation({
        loaded: true,
        coordinates: {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        },
        error: null,
      });
    };

    const onError = (error) => {
      setLocation((state) => ({
        ...state,
        loaded: true,
        error: { code: error.code, message: error.message },
      }));
    };

    // Start watching position continuously for live tracking
    const watcher = navigator.geolocation.watchPosition(onSuccess, onError, {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10000,
      ...options,
    });

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return location;
};

export default useGeolocation;
