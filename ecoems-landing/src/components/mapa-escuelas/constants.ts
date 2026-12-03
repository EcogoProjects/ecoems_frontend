// Static map constants

export const DRAWER_BG =
  "url('data:image/svg+xml;utf8,%3Csvg width=%22400%22 height=%22200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%234A3320%22/%3E%3Ccircle cx=%2250%22 cy=%2250%22 r=%22150%22 fill=%22%23C89F6B%22 opacity=%220.1%22/%3E%3Ccircle cx=%22350%22 cy=%22150%22 r=%22100%22 fill=%22%232B1D14%22 opacity=%220.3%22/%3E%3C/svg%3E') center/cover";

export const MAP_CENTER: [number, number] = [19.35, -99.6];
export const MAP_DEFAULT_ZOOM = 9;
const CARTO_API_KEY = process.env.NEXT_PUBLIC_CARTO_API_KEY?.trim();
const CARTO_BASE_TILE_URL =
  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png";

export const TILE_URL = CARTO_API_KEY
  ? `${CARTO_BASE_TILE_URL}?key=${encodeURIComponent(CARTO_API_KEY)}`
  : CARTO_BASE_TILE_URL;

export const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';
export const PAGINATION_STEP = 50;
