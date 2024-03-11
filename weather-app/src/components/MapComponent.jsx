import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { useEffect } from "react";
import "ol/ol.css";

export default function MapComponent({ url, styling }) {
  useEffect(() => {
    const layer = new TileLayer({
      preload: Infinity,
      source: new OSM({
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
      }),
    });

    const map = new Map({
      target: "map",
      layers: [layer],
      view: new View({
        center: [0, 0],
        zoom: 0,
      }),
    });
    return () => map.setTarget(null);
  }, []);

  return (
    <>
      <div
        style={{ height: "100dvh", width: "100%", position: "relative", zIndex: 0 }}
        id="map"
        className="map-container"
      >
        <img
          src={url}
          alt="img"
          style={{
            height: "100dvh",
            width: "100%",
            position: "absolute",
            zIndex: 1,
          }}
          
        />
      </div>
    </>
  );
}
