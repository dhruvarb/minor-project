import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const evIcon = new L.DivIcon({
  html: '<div class="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center">⚡</div>',
  className: "",
  iconAnchor: [12, 12],
});

export default function ParkingMap({ parkings }) {
  return (
    <MapContainer center={[12.9716, 77.5946]} zoom={13} className="h-96 w-full rounded-lg">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {parkings.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={p.ev ? evIcon : defaultIcon}
        >
          <Popup>
            <b>{p.name}</b>
            <br />
            {p.ev ? "EV Charging Available ⚡" : "No EV Charging"}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
