import React from "react";
import {MapContainer,TileLayer,Marker, ZoomControl} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapPage.css';
import { useSelector } from "react-redux";
import ImageMarker,{radarBlipIcon} from "../components/ImageMarker";

const isValidLatLng = (lat, lng) =>
        typeof lat === "number" &&
        typeof lng === "number" &&
        Number.isFinite(lat) &&
        Number.isFinite(lng);
const MapPage=()=>{
    const key = 'cb1_5kz3_1_902e5e1c949f5927c31b78dc';
    const myLocation = useSelector((state) => state.map?.myLocation);
    const users = useSelector((state) => state.map?.onlineUsers) ?? [];
    
    console.log("render myLocation:", myLocation, "users:", users);
    const markers=  users.map((user)=>{
        console.log(user);
        const lat = user?.coords?.lat;
        const lng = user?.coords?.lng;
        if (!isValidLatLng(lat, lng)) {
            return null;
        }
        return( 
            <Marker
            key={user.socketId}
            position={[lat, lng]}
            icon={radarBlipIcon}
          />
        )
    })
    console.log(markers);
   return(
    <div className="map_page_container">
        <MapContainer center={[myLocation?.lat,myLocation?.lng]} zoom={3} style={{ height: "95vh", width: "100%" }}>
            <TileLayer
                    url={`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${key}`}
                    attribution="&copy; OpenStreetMap contributors"/>
                    {markers}
            </MapContainer>
    </div>
    
   )
}

export default MapPage;

