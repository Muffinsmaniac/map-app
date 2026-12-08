import { useEffect, useRef } from "react";
import {Map} from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'

function App() {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new Map({
      container: mapContainer.current,
      style: 'https://demotiles.maplibre.org/globe.json',
      center: [0, 0],
      zoom: 2,
    });

    return () => map.remove();
  }, []);

  return (
    <>
      <div
      ref={mapContainer}
      style={{ width: "100%", height: "600px" }}
      />
    </>
  )
}

export default App
