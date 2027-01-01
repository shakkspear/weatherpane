// Locationforecast 2.0 codes: https://github.com/metno/weathericons/blob/main/weather/legend.csv
// The storm scene draws rain, so keep snow and sleet even when thunder is forecast.
const conditions = {
  clearsky: 'clear',
  fair: 'clear',
  partlycloudy: 'partly',
  cloudy: 'over',
  fog: 'fog',

  lightrain: 'lightRain',
  rain: 'rain',
  heavyrain: 'heavyRain',
  lightrainshowers: 'lightRain',
  rainshowers: 'rain',
  heavyrainshowers: 'heavyRain',
  lightrainandthunder: 'storm',
  rainandthunder: 'storm',
  heavyrainandthunder: 'storm',
  lightrainshowersandthunder: 'storm',
  rainshowersandthunder: 'storm',
  heavyrainshowersandthunder: 'storm',

  lightsleet: 'mix',
  sleet: 'mix',
  heavysleet: 'mix',
  lightsleetshowers: 'mix',
  sleetshowers: 'mix',
  heavysleetshowers: 'mix',
  lightsleetandthunder: 'mix',
  sleetandthunder: 'mix',
  heavysleetandthunder: 'mix',
  lightssleetshowersandthunder: 'mix', // MET spells this with an extra s.
  lightsleetshowersandthunder: 'mix',
  sleetshowersandthunder: 'mix',
  heavysleetshowersandthunder: 'mix',

  lightsnow: 'flurry',
  snow: 'snow',
  heavysnow: 'heavySnow',
  lightsnowshowers: 'flurry',
  snowshowers: 'snow',
  heavysnowshowers: 'heavySnow',
  lightsnowandthunder: 'flurry',
  snowandthunder: 'snow',
  heavysnowandthunder: 'heavySnow',
  lightssnowshowersandthunder: 'flurry', // Same spelling issue as sleet.
  lightsnowshowersandthunder: 'flurry',
  snowshowersandthunder: 'snow',
  heavysnowshowersandthunder: 'heavySnow',

  // Only these daylight variants trade precipitation intensity for visible sun.
  lightrainshowers_day: 'sunRain',
  rainshowers_day: 'sunRain',
  lightsnowshowers_day: 'sunSnow',
  snowshowers_day: 'sunSnow'
}

export function conditionFor(symbolCode, time) {
  if (typeof symbolCode === 'string') {
    // A long forecast period can extend past sunset.
    const afterDark = time === 'night' && symbolCode.endsWith('_day')
    if (!afterDark && Object.hasOwn(conditions, symbolCode)) return conditions[symbolCode]
    const base = /^([a-z]+)_(?:day|night|polartwilight)$/.exec(symbolCode)?.[1]
    if (base && Object.hasOwn(conditions, base)) return conditions[base]
  }
  throw new RangeError('Unknown MET symbol_code' + (typeof symbolCode === 'string' ? ' ' + symbolCode : ''))
}
