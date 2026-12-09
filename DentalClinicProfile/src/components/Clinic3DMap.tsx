import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Compass,
  ExternalLink,
  Eye,
  Layers,
  MapPin,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";

const CLINIC_COORDS: [number, number] = [110.8182923, -7.5807717];
const DEFAULT_ZOOM = 17.4;
const DEFAULT_PITCH = 52;
const DEFAULT_BEARING = -18;
const STREET_VIEW_360_URL =
  "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-7.5807717,110.8182923";

type MapLayerId = "peta" | "satelit" | "medan" | "streetview";

const LAYER_OPTIONS: { id: MapLayerId; label: string }[] = [
  { id: "satelit", label: "Satelit" },
  { id: "peta", label: "Peta 3D" },
  { id: "medan", label: "Medan" },
  { id: "streetview", label: "360°" },
];

function getStyleForLayer(
  layer: Exclude<MapLayerId, "streetview">
): string | maplibregl.StyleSpecification {
  if (layer === "peta") {
    return "https://tiles.openfreemap.org/styles/liberty";
  }

  if (layer === "satelit") {
    return {
      version: 8,
      sources: {
        "esri-satellite": {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          ],
          tileSize: 256,
          maxzoom: 19,
        },
      },
      layers: [
        {
          id: "esri-satellite-layer",
          type: "raster",
          source: "esri-satellite",
        },
      ],
    };
  }

  return {
    version: 8,
    sources: {
      opentopo: {
        type: "raster",
        tiles: ["https://tile.opentopomap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        maxzoom: 17,
      },
    },
    layers: [
      {
        id: "opentopo-layer",
        type: "raster",
        source: "opentopo",
      },
    ],
  };
}

export function Clinic3DMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const orbitRafRef = useRef<number | null>(null);

  const [mapError, setMapError] = useState(false);
  const [is3D, setIs3D] = useState(true);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [activeLayer, setActiveLayer] = useState<MapLayerId>("satelit");
  const [layerMenuOpen, setLayerMenuOpen] = useState(false);

  // Interactive Street View 360° pan & zoom state
  const [svZoom, setSvZoom] = useState(1);
  const [svPanX, setSvPanX] = useState(0);
  const svDragStartRef = useRef<{ x: number; basePanX: number } | null>(null);

  const isStreetView = activeLayer === "streetview";

  const stopOrbit = () => {
    if (orbitRafRef.current !== null) {
      cancelAnimationFrame(orbitRafRef.current);
      orbitRafRef.current = null;
    }
    setIsOrbiting(false);
  };

  useEffect(() => {
    if (!containerRef.current) return;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: getStyleForLayer("satelit"),
        center: CLINIC_COORDS,
        zoom: DEFAULT_ZOOM,
        pitch: DEFAULT_PITCH,
        bearing: DEFAULT_BEARING,
        attributionControl: false,
      });
    } catch {
      setMapError(true);
      return;
    }

    mapRef.current = map;

    map.addControl(
      new maplibregl.NavigationControl({ visualizePitch: true }),
      "top-right"
    );

    map.on("error", (e: { error?: unknown }) => {
      if (!map.isStyleLoaded() && e?.error) {
        setMapError(true);
      }
    });

    map.on("style.load", () => {
      const style = map.getStyle();
      const buildingLayer = style?.layers?.find(
        (layer: { id: string; type: string }) => layer.type === "fill-extrusion"
      );
      if (buildingLayer) {
        try {
          map.setPaintProperty(buildingLayer.id, "fill-extrusion-color", "#E6DFD2");
          map.setPaintProperty(buildingLayer.id, "fill-extrusion-opacity", 0.9);
        } catch {
          // Keep default style paint properties if layer uses expressions
        }
      }
    });

    const handleUserInteract = () => {
      if (orbitRafRef.current !== null) {
        cancelAnimationFrame(orbitRafRef.current);
        orbitRafRef.current = null;
        setIsOrbiting(false);
      }
    };

    map.on("dragstart", handleUserInteract);
    map.on("wheel", handleUserInteract);
    map.on("touchstart", handleUserInteract);

    const markerEl = document.createElement("div");
    markerEl.className = "flex flex-col items-center cursor-pointer select-none";
    markerEl.innerHTML = `
      <div style="background:#121417;color:#FFFFFF;border:1.5px solid #D4AF5A;padding:4px 10px;border-radius:9999px;font-size:11px;font-weight:700;white-space:nowrap;box-shadow:0 8px 20px rgba(18,20,23,0.35);display:flex;align-items:center;gap:5px;">
        <span style="width:7px;height:7px;border-radius:9999px;background:#D4AF5A;display:inline-block;"></span>
        <span>New Life Dental Clinic</span>
      </div>
      <div style="width:2px;height:14px;background:#121417;"></div>
      <div style="width:10px;height:10px;border-radius:9999px;background:#D4AF5A;border:2px solid #121417;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>
    `;

    const popup = new maplibregl.Popup({ offset: 26, closeButton: false }).setHTML(
      `<div style="font-family:inherit;padding:2px 4px;text-align:left;">
        <p style="font-weight:700;font-size:12px;color:#121417;margin:0;">${CLINIC_INFO.name}</p>
        <p style="font-size:11px;color:#4F4D47;margin:2px 0 6px;">Jl. Gatot Subroto No.289 B, Kratonan</p>
        <div style="display:flex;gap:10px;align-items:center;">
          <a href="${CLINIC_INFO.googleMapsSearchUrl}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#9A7222;text-decoration:none;">Google Maps →</a>
          <a href="${STREET_VIEW_360_URL}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#121417;text-decoration:none;">Street View 360° →</a>
        </div>
      </div>`
    );

    new maplibregl.Marker({ element: markerEl, anchor: "bottom" })
      .setLngLat(CLINIC_COORDS)
      .setPopup(popup)
      .addTo(map);

    return () => {
      if (orbitRafRef.current !== null) {
        cancelAnimationFrame(orbitRafRef.current);
        orbitRafRef.current = null;
      }
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const handleToggleOrbit360 = () => {
    const map = mapRef.current;
    if (!map) return;

    if (activeLayer === "streetview") {
      setActiveLayer("satelit");
    }

    if (isOrbiting) {
      stopOrbit();
      return;
    }

    setIs3D(true);
    setIsOrbiting(true);
    map.easeTo({
      center: CLINIC_COORDS,
      pitch: 56,
      zoom: DEFAULT_ZOOM,
      duration: 500,
    });

    let lastTime = performance.now();
    const rotate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (mapRef.current) {
        const nextBearing = (mapRef.current.getBearing() + dt * 18) % 360;
        mapRef.current.setBearing(nextBearing);
      }
      orbitRafRef.current = requestAnimationFrame(rotate);
    };

    orbitRafRef.current = requestAnimationFrame(rotate);
  };

  const handleSelectLayer = (layerId: MapLayerId) => {
    setActiveLayer(layerId);
    setLayerMenuOpen(false);

    if (layerId === "streetview") {
      stopOrbit();
      setSvZoom(1.08);
      setSvPanX(0);
      return;
    }

    const map = mapRef.current;
    if (!map) return;

    map.setStyle(getStyleForLayer(layerId));
    if (layerId === "medan") {
      map.easeTo({ zoom: 16.5, duration: 500 });
    }
  };

  const handleToggleDimension = () => {
    stopOrbit();
    if (activeLayer === "streetview") {
      setActiveLayer("satelit");
    }
    const next3D = !is3D;
    setIs3D(next3D);
    mapRef.current?.easeTo({
      pitch: next3D ? DEFAULT_PITCH : 0,
      bearing: next3D ? DEFAULT_BEARING : 0,
      zoom: next3D ? DEFAULT_ZOOM : 17.2,
      duration: 650,
    });
  };

  const handleResetView = () => {
    stopOrbit();
    if (activeLayer === "streetview") {
      setSvZoom(1.08);
      setSvPanX(0);
      return;
    }
    setIs3D(true);
    mapRef.current?.flyTo({
      center: CLINIC_COORDS,
      zoom: DEFAULT_ZOOM,
      pitch: DEFAULT_PITCH,
      bearing: DEFAULT_BEARING,
      duration: 800,
    });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E0D4] bg-white shadow-sm">
      <div className="relative h-72 w-full bg-[#EFECE6]">
        {mapError && !isStreetView ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <MapPin className="h-7 w-7 text-[#9A7222]" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-[#121417]">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1 text-xs text-[#4F4D47]">
              {CLINIC_INFO.shortAddress}
            </p>
            <a
              href={CLINIC_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#121417] px-4 py-2 text-xs font-semibold text-white"
            >
              <span>Buka Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D4AF5A]" />
            </a>
          </div>
        ) : (
          <>
            {/* MapLibre 3D/Satellite/Terrain Canvas */}
            <div
              ref={containerRef}
              className={`h-full w-full ${isStreetView ? "invisible pointer-events-none" : ""}`}
            />

            {/* Street View 360° Interactive View */}
            {isStreetView && (
              <div
                className="absolute inset-0 overflow-hidden bg-[#121417] cursor-grab active:cursor-grabbing select-none"
                onPointerDown={(e) => {
                  svDragStartRef.current = { x: e.clientX, basePanX: svPanX };
                }}
                onPointerMove={(e) => {
                  if (!svDragStartRef.current) return;
                  const delta = e.clientX - svDragStartRef.current.x;
                  const clamped = Math.max(-140, Math.min(140, svDragStartRef.current.basePanX + delta));
                  setSvPanX(clamped);
                }}
                onPointerUp={() => {
                  svDragStartRef.current = null;
                }}
                onPointerLeave={() => {
                  svDragStartRef.current = null;
                }}
              >
                <img
                  src="/images/clinic-streetview.jpg"
                  alt="Tampilan Street View 360 New Life Dental Clinic Solo"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-150 ease-out"
                  style={{
                    transform: `translateX(${svPanX}px) scale(${svZoom})`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#121417]/55 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121417]/75 to-transparent"
                />

                {/* Street View Top-Right Zoom Controls */}
                <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-lg border border-white/20 bg-[#121417]/85 text-white shadow-md backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setSvZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                    aria-label="Perbesar Street View"
                    className="p-2 hover:bg-white/10 cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSvZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                    aria-label="Perkecil Street View"
                    className="border-t border-white/15 p-2 hover:bg-white/10 cursor-pointer"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Street View Open Full Google 360° */}
                <a
                  href={STREET_VIEW_360_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#121417]/90 px-3 py-1.5 text-[11px] font-semibold text-[#D4AF5A] border border-[#D4AF5A]/40 shadow-md backdrop-blur-sm hover:bg-[#121417]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buka 360° Penuh</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Top-left controls */}
            <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectLayer(isStreetView ? "satelit" : "streetview")}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold shadow-sm backdrop-blur-sm transition-colors cursor-pointer ${
                  isStreetView
                    ? "border-[#121417] bg-[#121417] text-[#D4AF5A]"
                    : "border-[#E6E0D4] bg-white/95 text-[#121417] hover:border-[#B5892E] hover:text-[#9A7222]"
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Street View 360°</span>
              </button>

              {!isStreetView && (
                <>
                  <button
                    type="button"
                    onClick={handleToggleDimension}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6E0D4] bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#121417] shadow-sm backdrop-blur-sm transition-colors hover:border-[#B5892E] hover:text-[#9A7222] cursor-pointer"
                  >
                    <span>{is3D ? "3D" : "2D"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleOrbit360}
                    aria-pressed={isOrbiting}
                    title="Putar kamera 360° mengelilingi klinik"
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold shadow-sm backdrop-blur-sm transition-colors cursor-pointer ${
                      isOrbiting
                        ? "border-[#121417] bg-[#121417] text-[#D4AF5A]"
                        : "border-[#E6E0D4] bg-white/95 text-[#121417] hover:border-[#B5892E] hover:text-[#9A7222]"
                    }`}
                  >
                    <Compass
                      className={`h-3.5 w-3.5 ${isOrbiting ? "animate-spin" : "text-[#9A7222]"}`}
                      aria-hidden="true"
                    />
                    <span>{isOrbiting ? "Berhenti" : "Orbit"}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleResetView}
                title="Fokus kembali ke klinik"
                aria-label="Fokus kembali ke klinik"
                className="inline-flex items-center gap-1 rounded-lg border border-[#E6E0D4] bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#121417] shadow-sm backdrop-blur-sm transition-colors hover:border-[#B5892E] hover:text-[#9A7222] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Fokus</span>
              </button>
            </div>

            {/* Bottom-left: Google Maps-style Layers Picker */}
            <div className="absolute bottom-3 left-3 z-10">
              {layerMenuOpen && (
                <div className="mb-2 w-60 rounded-xl border border-[#E6E0D4] bg-white/98 p-2.5 text-left shadow-xl backdrop-blur-md">
                  <p className="px-1.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5E5B54]">
                    Jenis Peta
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {LAYER_OPTIONS.map((opt) => {
                      const selected = activeLayer === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectLayer(opt.id)}
                          className={`rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer ${
                            selected
                              ? "border-[#121417] bg-[#121417] text-[#D4AF5A]"
                              : "border-[#E6E0D4] bg-[#FAF8F5] text-[#121417] hover:border-[#B5892E]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {!isStreetView && (
                    <div className="mt-2 flex items-center justify-between border-t border-[#E6E0D4] pt-2 px-1">
                      <span className="text-[11px] font-medium text-[#4F4D47]">
                        Tampilan 3D
                      </span>
                      <button
                        type="button"
                        onClick={handleToggleDimension}
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
                          is3D
                            ? "bg-[#121417] text-[#D4AF5A]"
                            : "bg-[#E6E0D4] text-[#4F4D47]"
                        }`}
                      >
                        {is3D ? "Aktif" : "Mati"}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setLayerMenuOpen((prev) => !prev)}
                aria-expanded={layerMenuOpen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0D4] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#121417] shadow-md backdrop-blur-sm transition-colors hover:border-[#B5892E] hover:text-[#9A7222] cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5 text-[#9A7222]" aria-hidden="true" />
                <span>
                  Lapisan: {LAYER_OPTIONS.find((l) => l.id === activeLayer)?.label}
                </span>
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D4] bg-[#FAF8F5] px-4 py-3 text-xs">
        <div className="text-left">
          <p className="font-semibold text-[#121417]">
            Jl. Gatot Subroto No.289 B
          </p>
          <p className="text-[11px] text-[#5E5B54]">
            Dekat Simpang Jl. Veteran · Kratonan, Surakarta
          </p>
        </div>
        <a
          href={CLINIC_INFO.googleMapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#121417] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#252930]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
          <span>Buka Google Maps</span>
          <ExternalLink className="h-3 w-3 text-[#E8D5A3]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
