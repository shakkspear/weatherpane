import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createMet, sceneFromMet} from 'weatherpane/met'

// Trimmed recorded response from https://api.met.no/doc/ForecastJSON
// Weather data by MET Norway, https://creativecommons.org/licenses/by/4.0/
const recorded = JSON.parse(readFileSync(new URL('./fixtures/met.json', import.meta.url)))
const point = {lat: 60.1, lon: 10}
const start = Date.parse('2020-06-10T13:10:00Z')
const modified = 'Wed, 10 Jun 2020 13:04:26 GMT'
const hour = 3600000
const userAgent = 'weatherpane-dev/0.2 https://github.com/shakkspear/weatherpane'
const date = ms => new Date(ms).toUTCString()
const ok = (headers, body = recorded) => Response.json(body, {headers})
const status = (status, headers) => new Response(null, {status, headers})

function setup(t, ...replies) {
  let now = start
  const calls = []
  t.mock.method(Date, 'now', () => now)
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({url, headers: new Headers(options.headers)})
    assert.ok(replies.length, 'Unexpected forecast request')
    const reply = replies.shift()
    if (reply instanceof Error) throw reply
    return reply
  })
  return {calls, advance: ms => { now += ms }, ...createMet({userAgent})}
}

test('missing or invalid identification fails synchronously before fetch', () => {
  assert.throws(() => createMet(), /MET Norway.*userAgent/)
  for (const value of [undefined, 1, '', '  ', 'node', '???', userAgent + '\r\nHeader: value']) {
    assert.throws(() => createMet({userAgent: value}), /userAgent/)
  }
})

test('saved MET GeoJSON uses longitude first and converts without a network client', t => {
  const {calls} = setup(t)
  const scene = sceneFromMet(recorded, new Date('2020-06-10T21:00:00Z'))
  assert.equal(scene.symbolCode, 'partlycloudy_day')
  assert.equal(scene.time, 'sunset')
  assert.throws(() => sceneFromMet({}, new Date(start)), /coordinates/)
  assert.throws(() => sceneFromMet(recorded, new Date(NaN)), /date/)
  assert.throws(() => sceneFromMet(recorded, new Date(start - hour)), /No MET forecast period/)
  assert.equal(calls.length, 0)
})

test('a six-hour daytime shower crossing sunset loses the sun and keeps the original code', async t => {
  const body = {properties: {timeseries: [{
    time: '2026-03-20T16:00:00Z',
    data: {next_6_hours: {summary: {symbol_code: 'rainshowers_day'}}}
  }]}}
  const {forecast, advance, calls} = setup(t, ok({}, body))
  advance(Date.parse('2026-03-20T16:00:00Z') - start)
  const location = {lat: 0, lon: 0}
  assert.equal((await forecast(location)).condition, 'sunRain')
  advance(174 * 60000)
  const {symbolCode, condition, time} = await forecast(location)
  assert.deepEqual([symbolCode, condition, time], ['rainshowers_day', 'rain', 'night'])
  assert.equal(calls.length, 1)
})

test('validates ranges and truncates both coordinates, including negative fractions', async t => {
  const {forecast, calls, advance} = setup(t, ok(), ok(), ok())
  for (const [lat, lon] of [[-91, 0], [0, 181], [Infinity, 0], [0, NaN], ['0', 0], [null, 0]]) {
    await assert.rejects(forecast({lat, lon}), RangeError)
  }
  assert.equal(calls.length, 0)
  await forecast({lat: -27.469899, lon: 153.025199})
  advance(1000)
  await forecast({lat: -0.00009, lon: -1.001})
  advance(1000)
  await forecast({lat: 0.0003, lon: 1e-8})
  assert.equal(calls[0].url, 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=-27.4698&lon=153.0251')
  assert.ok(calls[1].url.endsWith('lat=0&lon=-1.001'))
  assert.ok(calls[2].url.endsWith('lat=0.0003&lon=0'))
  assert.equal(calls[0].headers.get('User-Agent'), userAgent)
  assert.equal(calls[0].headers.has('If-Modified-Since'), false)
})

test('concurrent and equivalent locations share one download, returning independent sky options', async t => {
  const {forecast, calls} = setup(t, ok())
  const [a, b] = await Promise.all([forecast(point), forecast({...point, lat: 60.10009})])
  assert.equal(calls.length, 1)
  assert.deepEqual(a, b)
  assert.equal(a.condition, 'partly')
  assert.equal(a.time, 'day')
  assert.equal(a.symbolCode, 'partlycloudy_day')
  assert.equal(a.forecastTime, recorded.properties.timeseries[0].time)
  assert.equal(a.updatedAt, recorded.properties.meta.updated_at)
  assert.match(a.attribution, /MET Norway.*api\.met\.no.*CC BY 4\.0.*creativecommons\.org\/licenses\/by\/4\.0\/.*adapted/)
  a.condition = 'clear'
  assert.equal((await forecast(point)).condition, 'partly')
  assert.equal(calls.length, 1)
})

test('Expires and exact If-Modified-Since apply across 304 and subsequent 200', async t => {
  const replacement = structuredClone(recorded)
  replacement.properties.timeseries[0].data.next_12_hours.summary.symbol_code = 'fog'
  const {forecast, calls, advance} = setup(t,
    ok({'Last-Modified': modified, Expires: date(start + 4 * hour)}),
    status(304, {Expires: date(start + 9 * hour)}),
    ok({}, replacement))
  await forecast(point)
  advance(4 * hour - 1)
  await forecast(point)
  assert.equal(calls.length, 1)
  advance(1)
  assert.equal((await forecast(point)).condition, 'partly')
  assert.equal(calls[1].headers.get('If-Modified-Since'), modified)
  advance(5 * hour - 1)
  await forecast(point)
  assert.equal(calls.length, 2)
  advance(1)
  assert.equal((await forecast(point)).condition, 'fog')
  assert.equal(calls[2].headers.get('If-Modified-Since'), modified)
})

test('minimum interval is three hours even with earlier Expires or no headers', async t => {
  const {forecast, calls, advance} = setup(t,
    ok({Expires: date(start + hour), 'Last-Modified': date(start + hour)}), ok(), ok())
  await forecast(point)
  for (const expected of [1, 2]) {
    advance(3 * hour - 1)
    await forecast(point)
    assert.equal(calls.length, expected)
    advance(1)
    await forecast(point)
    assert.equal(calls.length, expected + 1)
    assert.equal(calls[expected].headers.has('If-Modified-Since'), false)
  }
})

test('cache hits reselect the current symbol and solar period, skipping empty final instants', async t => {
  const body = structuredClone(recorded)
  const step = body.properties.timeseries[0]
  step.data.next_6_hours.summary.symbol_code = 'rain'
  step.data.next_12_hours.summary.symbol_code = 'cloudy'
  body.properties.timeseries.push(
    {time: '2020-06-10T14:00:00Z', data: {next_1_hours: {summary: {symbol_code: 'snow'}}}},
    {time: '2020-06-10T15:00:00Z', data: {instant: {details: {}}}})
  const {forecast, advance, calls} = setup(t, ok({Expires: date(start + 15 * hour)}, body))
  const location = {lat: 0, lon: 0}
  assert.equal((await forecast(location)).condition, 'partly')
  advance(hour)
  assert.equal((await forecast(location)).condition, 'snow')
  advance(hour)
  assert.equal((await forecast(location)).condition, 'rain')
  advance(3 * hour)
  assert.equal((await forecast(location)).time, 'sunset')
  advance(hour)
  const evening = await forecast(location)
  assert.deepEqual([evening.condition, evening.time], ['over', 'night'])
  advance(6 * hour)
  await assert.rejects(forecast(location), /No MET forecast period/)
  assert.equal(calls.length, 1)
})

test('429 pauses other locations, observes both Retry-After forms and never retries automatically', async t => {
  const {forecast, advance, calls} = setup(t,
    status(429, {'Retry-After': '180'}), status(429, {'Retry-After': date(start + 360000)}), ok())
  await assert.rejects(forecast(point), /429/)
  advance(179999)
  await assert.rejects(forecast({lat: 1, lon: 1}), /429/)
  assert.equal(calls.length, 1)
  advance(1)
  await assert.rejects(forecast({lat: 1, lon: 1}), /429/)
  advance(179999)
  await assert.rejects(forecast({lat: 2, lon: 1}), /429/)
  assert.equal(calls.length, 2)
  advance(1)
  await forecast({lat: 2, lon: 1})
  await assert.rejects(forecast(point), /429/)
  assert.equal(calls.length, 3)
})

test('429 without Retry-After increases the pause on repeated throttling', async t => {
  const {forecast, advance, calls} = setup(t, status(429), status(429), ok())
  await assert.rejects(forecast(point), /429/)
  advance(59999)
  await assert.rejects(forecast({lat: 1, lon: 1}), /429/)
  assert.equal(calls.length, 1)
  advance(1)
  await assert.rejects(forecast({lat: 1, lon: 1}), /429/)
  advance(119999)
  await assert.rejects(forecast({lat: 2, lon: 1}), /429/)
  assert.equal(calls.length, 2)
  advance(1)
  await forecast({lat: 2, lon: 1})
  assert.equal(calls.length, 3)
})

test('403 stops this client, including other locations', async t => {
  const {forecast, advance, calls} = setup(t, status(403))
  await assert.rejects(forecast(point), /403.*userAgent/)
  advance(24 * hour)
  await assert.rejects(forecast({lat: 50, lon: 1}), /403/)
  assert.equal(calls.length, 1)
})

test('203 warns about deprecation while still serving the forecast', async t => {
  const warn = t.mock.method(console, 'warn', () => {})
  const {forecast} = setup(t, Response.json(recorded, {status: 203}))
  assert.equal((await forecast(point)).condition, 'partly')
  assert.match(warn.mock.calls[0].arguments[0], /203.*deprecation/)
})

test('a full cache will only replace expired locations', async t => {
  const {forecast, calls, advance} = setup(t, ...Array.from({length: 257}, () => ok()))
  for (let i = 0; i < 256; i++) {
    await forecast({lat: 0, lon: i - 128})
    advance(200)
  }
  await assert.rejects(forecast(point), /cache full/)
  await forecast({lat: 0, lon: -128})
  assert.equal(calls.length, 256)
  advance(3 * hour)
  await forecast(point)
  assert.equal(calls.length, 257)
})

test('network errors, HTTP failures, invalid data and unsolicited 304 cannot cause retry loops', async t => {
  const {forecast, advance, calls} = setup(t,
    Error('offline'), status(503), ok({}, {}), ok({}, {properties: {timeseries: []}}), status(304))
  for (const error of [/offline/, /503/, /timeseries/, /periods/, /304/]) {
    await assert.rejects(forecast(point), error)
    await assert.rejects(forecast(point), error)
    advance(3 * hour)
  }
  assert.equal(calls.length, 5)
})

test('Brisbane recording advances to the next hour without refetching despite past Expires', async t => {
  // First two hourly summaries from MET Norway, trimmed under CC BY 4.0.
  // https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=-27.4698&lon=153.0251
  const body = JSON.parse(readFileSync(new URL('./fixtures/met-brisbane.json', import.meta.url)))
  const {forecast, advance, calls} = setup(t, ok({Expires: 'Fri, 01 Jan 2027 00:53:20 GMT'}, body))
  const location = {lat: -27.4698, lon: 153.0251}
  const received = new Date('2027-01-01T00:53:23.297Z')
  advance(received.getTime() - start)
  const scene = await forecast(location)
  assert.deepEqual(scene, sceneFromMet(body, received))
  assert.deepEqual([scene.symbolCode, scene.condition, scene.time], ['clearsky_day', 'clear', 'day'])
  assert.equal(scene.forecastTime, '2027-01-01T00:00:00Z')
  assert.equal(scene.updatedAt, '2026-12-31T23:21:04Z')
  advance(Date.parse('2027-01-01T01:00:00Z') - received.getTime())
  assert.equal((await forecast(location)).forecastTime, '2027-01-01T01:00:00Z')
  assert.equal(calls.length, 1)
})
