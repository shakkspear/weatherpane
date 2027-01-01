// Only presets inferred from MET symbols. Keep this entry usable without lib.dom.
export interface MetForecast {
  condition: 'clear' | 'partly' | 'over' | 'fog' | 'lightRain' | 'rain' | 'heavyRain'
    | 'storm' | 'mix' | 'flurry' | 'snow' | 'heavySnow' | 'sunRain' | 'sunSnow'
  time: 'sunrise' | 'day' | 'sunset' | 'night'
  symbolCode: string
  /** UTC start of the selected forecast period. */
  forecastTime: string
  /** UTC model update time, when supplied by MET. */
  updatedAt: string | null
  attribution: string
}

/** Create once per server and share across requests. Requires Node.js with fetch. */
export function createMet(options: {userAgent: string}): {
  forecast(location: {lat: number, lon: number}): Promise<MetForecast>
}

/** Convert a saved Locationforecast GeoJSON feature at a given instant without HTTP. */
export function sceneFromMet(feature: unknown, date?: Date): MetForecast
