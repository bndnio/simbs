import type {
  ExpressionSpecification,
  FilterSpecification,
  LayerSpecification,
  StyleSpecification,
} from "maplibre-gl"
import { TERRAIN } from "./terrain"
import { places } from "./trails"
import type { PlaceCategory, TravelMode } from "./types"

export type MapView = {
  night: boolean
  areaId: string | null
  trailId: string | null
  placeId: string | null
  categories: PlaceCategory[]
  access: { from: string; by: TravelMode } | null
}

const TERRAIN_TILES = {
  type: "raster-dem" as const,
  tiles: ["https://tiles.mapterhorn.com/{z}/{x}/{y}.webp"],
  encoding: "terrarium" as const,
  tileSize: 512,
  maxzoom: 15,
}

const day = {
  sea: "#2b7189",
  lowland: "#d5dcae",
  forest: "#9dbb84",
  hills: "#739a69",
  summits: "#c9c3a0",
  wood: "#3f7d4c",
  woodOpacity: 0.2,
  town: "#ece4d2",
  shadow: "#21433c",
  highlight: "#fff6d2",
  road: "#fffaf0",
  highway: "#ffe39a",
  roadEdge: "#a89f86",
  building: "#d6c9b0",
  label: "#26382f",
  labelHalo: "#f3f1dc",
  seaLabel: "#d3eaf0",
  casing: "#ffffff",
  black: "#141414",
  greenway: "#c2410c",
  sky: "#8fc3d8",
  horizon: "#f7ecd0",
  fog: "#dfe9e0",
}

const night: typeof day = {
  sea: "#0b2230",
  lowland: "#1d3029",
  forest: "#182a25",
  hills: "#213a31",
  summits: "#3c4f45",
  wood: "#0b1613",
  woodOpacity: 0.35,
  town: "#2b3a34",
  shadow: "#030a0a",
  highlight: "#7fa392",
  road: "#4d6158",
  highway: "#8a7a45",
  roadEdge: "#14211d",
  building: "#33453d",
  label: "#d9e6da",
  labelHalo: "#0f1c18",
  seaLabel: "#6fa0b5",
  casing: "#f8fff4",
  black: "#101010",
  greenway: "#ff9a4d",
  sky: "#050d18",
  horizon: "#1d3546",
  fog: "#0d1a1e",
}

const FONT_REGULAR = ["Noto Sans Regular"]
const FONT_BOLD = ["Noto Sans Bold"]

const widthByZoom = (...stops: number[]): ExpressionSpecification =>
  [
    "interpolate",
    ["exponential", 1.5],
    ["zoom"],
    ...stops,
  ] as ExpressionSpecification

function baseLayers(colors: typeof day): LayerSpecification[] {
  return [
    {
      id: "land",
      type: "background",
      paint: { "background-color": colors.lowland },
    },
    {
      id: "relief",
      type: "color-relief",
      source: "hillshade",
      paint: {
        "color-relief-color": [
          "interpolate",
          ["linear"],
          ["elevation"],
          0,
          colors.lowland,
          90,
          colors.forest,
          320,
          colors.hills,
          700,
          colors.summits,
        ],
      },
    },
    {
      id: "wood",
      type: "fill",
      source: "base",
      "source-layer": "landcover",
      filter: ["==", ["get", "class"], "wood"],
      paint: {
        "fill-color": colors.wood,
        "fill-opacity": colors.woodOpacity,
      },
    },
    {
      id: "town",
      type: "fill",
      source: "base",
      "source-layer": "landuse",
      filter: [
        "match",
        ["get", "class"],
        ["residential", "commercial", "industrial", "retail"],
        true,
        false,
      ],
      paint: { "fill-color": colors.town, "fill-opacity": 0.7 },
    },
    {
      id: "hills",
      type: "hillshade",
      source: "hillshade",
      paint: {
        "hillshade-exaggeration": 0.55,
        "hillshade-shadow-color": colors.shadow,
        "hillshade-highlight-color": colors.highlight,
        "hillshade-accent-color": colors.shadow,
        "hillshade-illumination-direction": 315,
      },
    },
    {
      id: "water",
      type: "fill",
      source: "base",
      "source-layer": "water",
      paint: { "fill-color": colors.sea },
    },
    {
      id: "creeks",
      type: "line",
      source: "base",
      "source-layer": "waterway",
      minzoom: 11,
      paint: {
        "line-color": colors.sea,
        "line-width": widthByZoom(11, 0.5, 16, 2.5),
      },
    },
    {
      id: "road-edges",
      type: "line",
      source: "base",
      "source-layer": "transportation",
      minzoom: 11,
      filter: roadFilter,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": colors.roadEdge,
        "line-width": widthByZoom(11, 1.4, 16, 9),
        "line-opacity": 0.55,
      },
    },
    {
      id: "roads",
      type: "line",
      source: "base",
      "source-layer": "transportation",
      minzoom: 8,
      filter: roadFilter,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": [
          "match",
          ["get", "class"],
          ["motorway", "trunk", "primary"],
          colors.highway,
          colors.road,
        ],
        "line-width": widthByZoom(8, 0.5, 12, 1.4, 16, 7),
      },
    },
    {
      id: "buildings",
      type: "fill-extrusion",
      source: "base",
      "source-layer": "building",
      minzoom: 14,
      paint: {
        "fill-extrusion-color": colors.building,
        "fill-extrusion-height": ["coalesce", ["get", "render_height"], 5],
        "fill-extrusion-opacity": 0.85,
      },
    },
  ]
}

const roadFilter: FilterSpecification = [
  "match",
  ["get", "class"],
  ["motorway", "trunk", "primary", "secondary", "tertiary", "minor"],
  true,
  false,
]

function networkLayers(colors: typeof day): LayerSpecification[] {
  return [
    {
      id: "ferries",
      type: "line",
      source: "network",
      filter: ["==", ["get", "kind"], "ferry"],
      paint: {
        "line-color": colors.seaLabel,
        "line-width": 1.6,
        "line-dasharray": [3, 3],
        "line-opacity": 0.75,
      },
    },
    {
      id: "greenways-casing",
      type: "line",
      source: "network",
      filter: ["==", ["get", "kind"], "greenway"],
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": colors.casing,
        "line-width": widthByZoom(8, 2.5, 12, 5, 16, 9),
        "line-opacity": 0.85,
      },
    },
    {
      id: "greenways",
      type: "line",
      source: "network",
      filter: ["==", ["get", "kind"], "greenway"],
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": colors.greenway,
        "line-width": widthByZoom(8, 1.3, 12, 2.6, 16, 5),
      },
    },
  ]
}

function accessLayers(
  { access, areaId }: MapView,
  colors: typeof day
): LayerSpecification[] {
  if (!access || !areaId) return []
  const filter: FilterSpecification =
    access.by === "bus"
      ? ["all", ["==", ["get", "area"], areaId], ["==", ["get", "mode"], "bus"]]
      : [
          "all",
          ["==", ["get", "area"], areaId],
          ["==", ["get", "mode"], access.by],
          ["==", ["get", "from"], access.from],
        ]
  const layout = { "line-cap": "round", "line-join": "round" } as const
  return [
    {
      id: "access-casing",
      type: "line",
      source: "access",
      filter,
      layout,
      paint: {
        "line-color": colors.black,
        "line-width": widthByZoom(8, 6, 12, 9, 16, 14),
      },
    },
    {
      id: "access",
      type: "line",
      source: "access",
      filter,
      layout,
      paint: {
        "line-color": "#ffd23f",
        "line-width": widthByZoom(8, 3.4, 12, 5.5, 16, 9),
      },
    },
  ]
}

const difficultyColor = (colors: typeof day): ExpressionSpecification => [
  "match",
  ["get", "difficulty"],
  "green",
  "#1f9d45",
  "blue",
  "#1668d6",
  ["black", "double"],
  colors.black,
  "#8a5a3c",
]

function trailLayers(
  { trailId }: MapView,
  colors: typeof day
): LayerSpecification[] {
  const layout = { "line-cap": "round", "line-join": "round" } as const
  const chosen: FilterSpecification = ["==", ["get", "id"], trailId ?? ""]
  const dimmed = trailId ? 0.45 : 1
  return [
    {
      id: "trails-casing",
      type: "line",
      source: "trails",
      minzoom: 10,
      layout,
      paint: {
        "line-color": colors.casing,
        "line-width": widthByZoom(10, 1.6, 13, 4.4, 17, 10),
        "line-opacity": dimmed,
      },
    },
    {
      id: "trails",
      type: "line",
      source: "trails",
      minzoom: 9,
      layout,
      paint: {
        "line-color": difficultyColor(colors),
        "line-width": widthByZoom(10, 0.9, 13, 2.5, 17, 6),
        "line-opacity": dimmed,
      },
    },
    {
      id: "trails-double",
      type: "line",
      source: "trails",
      minzoom: 12,
      filter: ["==", ["get", "difficulty"], "double"],
      paint: {
        "line-color": "#ffd23f",
        "line-width": widthByZoom(12, 0.6, 17, 2),
        "line-dasharray": [3, 3],
        "line-opacity": dimmed,
      },
    },
    {
      id: "chosen-trail-casing",
      type: "line",
      source: "trails",
      filter: chosen,
      layout,
      paint: {
        "line-color": "#ffd23f",
        "line-width": widthByZoom(10, 7, 13, 12, 17, 22),
      },
    },
    {
      id: "chosen-trail",
      type: "line",
      source: "trails",
      filter: chosen,
      layout,
      paint: {
        "line-color": difficultyColor(colors),
        "line-width": widthByZoom(10, 3, 13, 5.5, 17, 11),
      },
    },
    {
      id: "trails-touch",
      type: "line",
      source: "trails",
      minzoom: 11.5,
      filter: ["has", "name"],
      paint: { "line-color": "#000", "line-opacity": 0, "line-width": 20 },
    },
  ]
}

function labelLayers(colors: typeof day): LayerSpecification[] {
  const text = (color: string) => ({
    "text-color": color,
    "text-halo-color": colors.labelHalo,
    "text-halo-width": 1.6,
  })
  return [
    {
      id: "greenway-names",
      type: "symbol",
      source: "network",
      filter: ["==", ["get", "kind"], "greenway"],
      minzoom: 10,
      layout: {
        "symbol-placement": "line",
        "symbol-spacing": 420,
        "text-field": ["get", "name"],
        "text-font": FONT_BOLD,
        "text-size": 12,
        "text-offset": [0, 1],
      },
      paint: text(colors.greenway),
    },
    {
      id: "trail-names",
      type: "symbol",
      source: "trails",
      minzoom: 13.6,
      filter: ["has", "name"],
      layout: {
        "symbol-placement": "line",
        "symbol-spacing": 320,
        "text-field": ["coalesce", ["get", "name"], ""],
        "text-font": FONT_BOLD,
        "text-size": widthByZoom(13, 10.5, 17, 15),
        "text-offset": [0, 0.95],
      },
      paint: text(colors.label),
    },
    {
      id: "sea-names",
      type: "symbol",
      source: "base",
      "source-layer": "water_name",
      layout: {
        "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]],
        "text-font": ["Noto Sans Italic"],
        "text-size": 12,
        "text-max-width": 7,
      },
      paint: { "text-color": colors.seaLabel },
    },
    {
      id: "peaks",
      type: "symbol",
      source: "base",
      "source-layer": "mountain_peak",
      minzoom: 11.5,
      filter: ["all", ["has", "name"], ["has", "ele"]],
      layout: {
        "text-field": [
          "concat",
          ["get", "name"],
          "\n",
          ["to-string", ["get", "ele"]],
          " m",
        ],
        "text-font": FONT_REGULAR,
        "text-size": 11,
      },
      paint: text(colors.label),
    },
    {
      id: "towns",
      type: "symbol",
      source: "base",
      "source-layer": "place",
      filter: [
        "match",
        ["get", "class"],
        ["city", "town", "village", "suburb"],
        true,
        false,
      ],
      layout: {
        "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]],
        "text-font": FONT_BOLD,
        "text-size": ["match", ["get", "class"], "city", 17, "town", 14, 11.5],
        "text-max-width": 8,
      },
      paint: text(colors.label),
    },
  ]
}

function placeLayers({ categories, placeId }: MapView): LayerSpecification[] {
  const visible: FilterSpecification = [
    "any",
    ["in", ["get", "category"], ["literal", categories]],
    ["==", ["get", "id"], placeId ?? ""],
  ]
  return [
    {
      id: "places",
      type: "symbol",
      source: "places",
      filter: visible,
      layout: {
        "icon-image": ["concat", "place-", ["get", "category"]],
        "icon-size": ["case", ["==", ["get", "id"], placeId ?? ""], 0.72, 0.5],
        "icon-anchor": "bottom",
        "icon-allow-overlap": true,
        "text-field": ["step", ["zoom"], "", 12.5, ["get", "name"]],
        "text-font": FONT_BOLD,
        "text-size": 12,
        "text-anchor": "top",
        "text-offset": [0, 0.2],
        "text-optional": true,
        "text-max-width": 9,
      },
      paint: {
        "text-color": "#3b2415",
        "text-halo-color": "#fffdf4",
        "text-halo-width": 1.8,
      },
    },
  ]
}

const placeCollection: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: places.map(({ id, name, category, point }) => ({
    type: "Feature",
    properties: { id, name, category },
    geometry: { type: "Point", coordinates: point },
  })),
}

const OSM_CREDIT =
  '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>'

/** The whole map as a function of what's selected; MapLibre applies the diff */
export function rideMapStyle(view: MapView): StyleSpecification {
  const colors = view.night ? night : day
  return {
    version: 8,
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      base: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
      terrain: {
        ...TERRAIN_TILES,
        attribution:
          '<a href="https://mapterhorn.com/attribution">© Mapterhorn</a>',
      },
      hillshade: TERRAIN_TILES,
      trails: {
        type: "geojson",
        data: "/ride-map/trails.geojson",
        attribution: OSM_CREDIT,
      },
      network: { type: "geojson", data: "/ride-map/network.geojson" },
      access: { type: "geojson", data: "/ride-map/access.geojson" },
      places: { type: "geojson", data: placeCollection },
    },
    terrain: TERRAIN,
    sky: {
      "sky-color": colors.sky,
      "horizon-color": colors.horizon,
      "fog-color": colors.fog,
      "sky-horizon-blend": 0.6,
      "horizon-fog-blend": 0.7,
      "fog-ground-blend": 0.75,
    },
    layers: [
      ...baseLayers(colors),
      ...networkLayers(colors),
      ...accessLayers(view, colors),
      ...trailLayers(view, colors),
      ...labelLayers(colors),
      ...placeLayers(view),
    ],
  }
}
