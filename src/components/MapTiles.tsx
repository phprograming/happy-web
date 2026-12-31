import { TileLayer } from "react-leaflet";

const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN;

/** Usa o Mapbox quando há token. Sem ele, o OpenStreetMap, que não exige cadastro. */
const MapTiles = () => {
  if (mapboxToken) {
    return (
      <TileLayer
        attribution='&copy; <a href="https://www.mapbox.com/about/maps/">Mapbox</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url={`https://api.mapbox.com/styles/v1/mapbox/light-v10/tiles/256/{z}/{x}/{y}@2x?access_token=${mapboxToken}`}
      />
    );
  }

  return (
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
  );
};

export default MapTiles;
