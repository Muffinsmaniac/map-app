import { useEffect, useRef } from "react";
import { Map, setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import 'maplibre-gl/dist/maplibre-gl.css'

setWorkerUrl(workerUrl);

function App() {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new Map({
      container: mapContainer.current,
      style: "https://demotiles.maplibre.org/globe.json",
      center: [18, 59],
      zoom: 1,
    });

    return () => map.remove();
  }, []);

  return (
    <>
      <h3>Hello, world! Quite literally.</h3>
      <div
      ref={mapContainer}
      style={{ width: "100%", height: "600px" }}
      />
    </>
  )
}

export default App
