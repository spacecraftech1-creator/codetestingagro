import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const SupplierMap = () => {
  const position: [number, number] = [51.505, -0.09];

  return (
    <div className="bg-cream rounded-2xl p-2 shadow-md flex flex-col h-[300px] lg:h-[45%]">
      <div className="h-full w-full rounded-xl bg-gray-200 overflow-hidden relative z-0">
          <MapContainer center={position} zoom={12} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>
                Your Location
              </Popup>
            </Marker>
            <Circle
                center={position}
                radius={4000}
                pathOptions={{ color: '#5A6B2F', fillColor: '#D9E927', fillOpacity: 0.2 }}
            />
            <Marker position={[51.53, -0.11]}>
              <Popup>AgroSupply Co.</Popup>
            </Marker>
            <Marker position={[51.48, -0.07]}>
              <Popup>FarmDepot</Popup>
            </Marker>
            <Marker position={[51.51, -0.14]}>
              <Popup>GreenGrow</Popup>
            </Marker>
          </MapContainer>
      </div>
      <div className="mt-2 px-2 flex justify-between items-center">
        <span className="text-xs font-bold text-gray-500 uppercase">Radius: 25km</span>
        <span className="text-xs font-bold text-deep-olive">3 Suppliers Found</span>
      </div>
    </div>
  );
};

export default SupplierMap;
