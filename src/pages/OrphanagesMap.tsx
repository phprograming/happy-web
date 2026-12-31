import { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { FiPlus, FiArrowRight } from "react-icons/fi";
import { MapContainer, Marker, Popup } from 'react-leaflet';

import { FiArrowLeft } from "react-icons/fi";

import "../styles/pages/orphanages-map.css";

import mapMakerImg from "../images/map-marker.svg";
import MapTiles from "../components/MapTiles";
import mapIcon from "../utils/mapIcon";
import api from "../services/api";

interface Orphanage {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

const OrphanagesMap = () => {
  const [orphanages, setOrphanages] = useState<Orphanage[]>([]);
  const navigate = useNavigate();
  
  useEffect(() => {
    api.get("/orphanages").then(({ data }) => {
      setOrphanages(data);
    });
  }, []);

  return (
    <div id="page-map">
      <aside>
        <header>
          <img src={mapMakerImg} alt="Happy" />

          <h2>Escolha um orfanato no mapa</h2>
          <p>Muitas crianças estão esperando a sua visita :)</p>
        </header>

        <footer>
          <strong>Muritiba</strong>
          <span>Bahia</span>
          <button type="button" onClick={() => navigate(-1)}>
            <FiArrowLeft size={24} color="#FFF" />
          </button>
        </footer>
      </aside>

      <MapContainer
        center={[-12.623751,-38.9981043]}
        zoom={15}
        style={{ width: "100%", height: "100%" }}
      >
        <MapTiles />

        {orphanages.map((orphanage) => {
          return (
            <Marker
              key={orphanage.id}
              icon={mapIcon}
              position={[orphanage.latitude, orphanage.longitude]}
            >
              <Popup
                closeButton={false}
                minWidth={240}
                maxWidth={240}
                className="map-popup"
              >
                {orphanage.name}
                <Link to={`/orphanages/${orphanage.id}`}>
                  <FiArrowRight size="20" color="#FFF" />
                </Link>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <Link to="/orphanages/create" className="create-orphanage">
        <FiPlus size="32" color="#fff" />
      </Link>
    </div>
  );
};

export default OrphanagesMap;
