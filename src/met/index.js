import {setTimeout as wait} from 'node:timers/promises'
import {conditionFor} from './symbols.js'
import {timeFor} from './time.js'

const base = 'https://api.met.no/weatherapi/locationforecast/2.0/compact?'
const attribution = 'Weather data by MET Norway (https://api.met.no/) under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), adapted to weatherpane scenes.'
const hour = 3600000
// Apply the longer, worldwide minimum even inside the Nordic region.
const interval = 3 * hour

function coordinate(value, limit) {
  if (!Number.isFinite(value) || Math.abs(value) > limit) {
    throw RangeError('Expected latitude in [-90, 90] and longitude in [-180, 180]')
  }
  // Multiplying a four-decimal input by 1e4 can lose its last digit.
  if (Math.abs(value) < 0.0001) return 0
  return Number(String(value).replace(/(\.\d{4})\d+$/, '$1'))
}

function parse({properties} = {}) {
  if (!Array.isArray(properties?.timeseries)) throw Error('Missing MET timeseries')
  const steps = []
  for (const {time, data} of properties.timeseries) {
    const start = Date.parse(time)
    if (!Number.isFinite(start)) continue
    const symbols = [1, 6, 12].map(hours => ({
      end: start + hours * hour,
      code: data?.['next_' + hours + '_hours']?.summary?.symbol_code
    })).filter(s => s.code)
    if (symbols.length) steps.push({start, time, symbols})
  }
  if (!steps.length) throw Error('Missing MET forecast periods')
  const updatedAt = properties.meta?.updated_at
  return {steps, updatedAt: Number.isFinite(Date.parse(updatedAt)) ? updatedAt : null}
}

function scene({steps, updatedAt}, lat, lon, now) {
  // MET orders steps by UTC start. Select again on every cache hit so the
  // displayed weather and sun can change before a download is due.
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i]
    if (step.start > now) continue
    const symbol = step.symbols.find(s => now < s.end)
    if (!symbol) continue
    const time = timeFor(lat, lon, new Date(now))
    return {
      condition: conditionFor(symbol.code, time),
      time, symbolCode: symbol.code, forecastTime: step.time, updatedAt, attribution
    }
  }
  throw RangeError('No MET forecast period covers the current time')
}

// A previously downloaded GeoJSON feature can be rendered without HTTP.
export function sceneFromMet(feature, date = new Date()) {
  const point = feature?.geometry?.coordinates
  if (!Array.isArray(point)) throw TypeError('Missing MET point coordinates')
  if (!Number.isFinite(date.getTime())) throw RangeError('Invalid date')
  const lon = coordinate(point[0], 180), lat = coordinate(point[1], 90)
  return scene(parse(feature), lat, lon, date.getTime())
}

function retryAfter(value, now) {
  if (!value) return 0
  return /^\d+$/.test(value) ? now + Number(value) * 1000 : Date.parse(value) || 0
}

export function createMet({userAgent} = {}) {
  if (typeof userAgent !== 'string' || /[^\x20-\x7e]/.test(userAgent) ||
      !/[a-z0-9-]+\.[a-z]{2,}\b/i.test(userAgent)) {
    throw TypeError('MET Norway requires an identifying userAgent with your app name and contact URL or email. See https://api.met.no/doc/TermsOfService')
  }
  const cache = new Map()
  let queue = Promise.resolve(), nextStart = 0, blockedUntil = 0, backoff = 60000

  async function refresh(key, entry) {
    const delay = nextStart - Date.now()
    if (delay > 0) await wait(delay)
    const now = Date.now()
    if (blockedUntil > now) {
      if (blockedUntil === Infinity) throw Error('MET 403: check identification and terms before creating a new client')
      throw Error('MET 429: requests paused until ' + new Date(blockedUntil).toISOString())
    }
    // One client spaces starts and applies throttling to queued locations too.
    nextStart = now + 100
    const headers = {'User-Agent': userAgent.trim()}
    if (entry.modified) headers['If-Modified-Since'] = entry.modified
    entry.until = now + interval
    const response = await fetch(base + key, {headers, signal: AbortSignal.timeout(15000)})
    const {status} = response
    const get = name => response.headers.get(name)
    const received = Date.now()
    entry.until = Math.max(received + interval, Date.parse(get('Expires')) || 0)

    if (status !== 200 && status !== 203 && status !== 304) {
      const retry = retryAfter(get('Retry-After'), received)
      entry.until = Math.max(entry.until, retry)
      if (status === 403) blockedUntil = Infinity
      if (status === 429) {
        blockedUntil = Math.max(received + backoff, retry)
        backoff = Math.min(2 * backoff, interval)
      }
      await response.body?.cancel()
      if (status === 403) throw Error('MET 403: check your userAgent, contact details and terms of service')
      if (status === 429) throw Error('MET 429: throttled, no automatic retries')
      throw Error('MET Locationforecast HTTP ' + status)
    }
    if (status === 203) console.warn('MET Locationforecast HTTP 203: check for API deprecation')
    backoff = 60000
    if (status === 304) {
      if (!entry.data) throw Error('MET returned 304 without a cached forecast')
    } else {
      entry.data = parse(await response.json())
    }
    const modified = get('Last-Modified') ?? (status === 304 ? entry.modified : null)
    entry.modified = Date.parse(modified) <= received ? modified : null
    entry.error = null
  }

  async function forecast({lat, lon}) {
    lat = coordinate(lat, 90)
    lon = coordinate(lon, 180)
    const key = 'lat=' + lat + '&lon=' + lon
    const now = Date.now()
    let entry = cache.get(key)
    if (!entry) {
      // Never evict a fresh response to make room for a new location.
      if (cache.size >= 256) {
        const expired = [...cache].find(([, e]) => !e.pending && now >= e.until)
        if (!expired) throw RangeError('MET client cache full. Wait for a location to expire.')
        cache.delete(expired[0])
      }
      entry = {until: 0}
      cache.set(key, entry)
    }
    if (!entry.pending && now >= entry.until) {
      entry.pending = queue.then(() => refresh(key, entry)).catch(error => {
        entry.error = error
        throw error
      }).finally(() => { entry.pending = null })
      queue = entry.pending.catch(() => {})
    }
    if (entry.pending) await entry.pending
    if (entry.error) throw entry.error
    return scene(entry.data, lat, lon, Date.now())
  }
  return {forecast}
}
