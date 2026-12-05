import { Marker } from "react-leaflet";
import L from "leaflet";

export const radarBlipIcon = L.icon({
  iconUrl: "../resources/images/location-icon.svg",
  iconSize: [32, 32],
  iconAnchor: [16, 16], // Half of iconSize so center aligns with coordinates
  popupAnchor: [0, -16],
});

export default function ImageMarker({ position, socketId }) {
  console.log(position);
  return <Marker position={position} icon={radarBlipIcon} key={socketId} />;
}