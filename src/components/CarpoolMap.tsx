import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CarpoolMatch } from '../utils/matchingAlgorithm';
import { MapPin, Home, Navigation } from 'lucide-react';

interface CarpoolMapProps {
  matches: CarpoolMatch[];
  userAddress: string;
}

// Fix for default marker icons in Leaflet with webpack/vite
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Custom colored markers
const createColoredIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${color};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });
};

// Icons for different location types
const homeIcon = createColoredIcon('#3b82f6'); // Blue - Your home
const matchedHomeIcon = createColoredIcon('#f59e0b'); // Orange - Matched parent home
const activityIcon = createColoredIcon('#10b981'); // Green - Activity location

// Geocode address to coordinates (simplified - uses approximate coords for Tri-Valley area)
function geocodeAddress(address: string): [number, number] {
  // Base coordinates for Tri-Valley area cities
  const cityCoords: { [key: string]: [number, number] } = {
    'san ramon': [37.7799, -121.9780],
    'dublin': [37.7022, -121.9358],
    'pleasanton': [37.6624, -121.8747],
    'danville': [37.8216, -121.9999],
    'alamo': [37.8501, -122.0326],
  };

  const addressLower = address.toLowerCase();
  
  // Find matching city
  for (const [city, coords] of Object.entries(cityCoords)) {
    if (addressLower.includes(city)) {
      // Add slight random offset for visual distinction
      const offset = () => (Math.random() - 0.5) * 0.02;
      return [coords[0] + offset(), coords[1] + offset()];
    }
  }
  
  // Default to San Ramon center with offset
  const offset = () => (Math.random() - 0.5) * 0.03;
  return [37.7799 + offset(), -121.9780 + offset()];
}

// Component to fit map bounds to markers
function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  
  useEffect(() => {
    if (positions.length > 0) {
      const bounds = L.latLngBounds(positions.map(p => L.latLng(p[0], p[1])));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
    }
  }, [map, positions]);
  
  return null;
}

export function CarpoolMap({ matches, userAddress }: CarpoolMapProps) {
  // Generate all marker positions
  const markers = useMemo(() => {
    const allMarkers: Array<{
      position: [number, number];
      type: 'your-home' | 'matched-home' | 'activity';
      label: string;
      details: string;
    }> = [];

    // Your home
    if (userAddress) {
      allMarkers.push({
        position: geocodeAddress(userAddress),
        type: 'your-home',
        label: 'Your Home',
        details: userAddress || 'Your location'
      });
    }

    // Matched parents' homes and activities
    matches.forEach((match) => {
      // Matched parent's home
      allMarkers.push({
        position: geocodeAddress(match.matchedParent.address),
        type: 'matched-home',
        label: `${match.matchedParent.name}'s Home`,
        details: match.matchedParent.address
      });

      // Activity location
      allMarkers.push({
        position: geocodeAddress(match.matchedParent.activityLocation),
        type: 'activity',
        label: `${match.matchedParent.childName}'s Activity`,
        details: match.matchedParent.activityLocation
      });
    });

    return allMarkers;
  }, [matches, userAddress]);

  const positions = markers.map(m => m.position);
  
  // Center of Tri-Valley area
  const defaultCenter: [number, number] = [37.7599, -121.9380];

  const getIcon = (type: string) => {
    switch (type) {
      case 'your-home': return homeIcon;
      case 'matched-home': return matchedHomeIcon;
      case 'activity': return activityIcon;
      default: return defaultIcon;
    }
  };

  return (
    <div className="bg-[#1a2942] rounded-xl overflow-hidden">
      {/* Map Header */}
      <div className="bg-[#0f1d33] px-4 py-3 flex items-center justify-between border-b border-[#2a3f5f]">
        <div className="flex items-center gap-2">
          <Navigation size={18} className="text-[#5cc5d4]" />
          <h3 className="text-sm font-medium text-white">Carpool Network Map</h3>
        </div>
      </div>

      {/* Map Container */}
      <div style={{ height: '400px', width: '100%' }}>
        <MapContainer
          center={defaultCenter}
          zoom={11}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {markers.map((marker, index) => (
            <Marker
              key={index}
              position={marker.position}
              icon={getIcon(marker.type)}
            >
              <Popup>
                <div className="text-sm">
                  <strong>{marker.label}</strong>
                  <br />
                  <span className="text-gray-600 text-xs">{marker.details}</span>
                </div>
              </Popup>
            </Marker>
          ))}
          
          <FitBounds positions={positions} />
        </MapContainer>
      </div>

      {/* Legend */}
      <div className="bg-[#0f1d33] px-4 py-4 border-t border-[#2a3f5f]">
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#3b82f6] border-2 border-white shadow"></div>
            <span className="text-gray-400">Your Home</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#f59e0b] border-2 border-white shadow"></div>
            <span className="text-gray-400">Matched Parents</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#10b981] border-2 border-white shadow"></div>
            <span className="text-gray-400">Activities</span>
          </div>
        </div>
      </div>
    </div>
  );
}
