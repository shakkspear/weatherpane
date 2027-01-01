import {readFile} from 'node:fs/promises'
import {createServer} from 'node:http'
import {createMet, sceneFromMet} from 'weatherpane/met'

// Share one cache across visitors. Only the server contacts MET.
const replay = process.argv.includes('--replay')
const met = replay ? null : createMet({userAgent: process.env.MET_USER_AGENT})
const saved = replay && JSON.parse(await readFile(new URL('../tests/fixtures/met.json', import.meta.url)))
const place = replay ? 'Norway · 60.1° N, 10° E' : 'Brisbane, Australia'
const library = await readFile(new URL(import.meta.resolve('weatherpane')))
const page = `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${place} forecast · weatherpane</title><link rel="icon" href="data:,">
<style>
  body{margin:0;background:#16273b;color:white;font:16px/1.5 system-ui,sans-serif}
  main{min-height:100svh;box-sizing:border-box;display:flex;flex-direction:column;gap:24px;padding:clamp(20px,6vw,96px)}
  header,p{display:flex;align-items:center;gap:12px;margin:0}
  header{font-size:20px;letter-spacing:-.04em;font-weight:600;flex-wrap:wrap}
  small{font-size:14px;letter-spacing:0;font-weight:500;margin-left:auto}
  article{margin:auto 0;text-shadow:0 2px 20px #10253a80}
  h1{font-size:clamp(38px,9vw,144px);font-weight:300;letter-spacing:-.055em;line-height:1.05;margin:12px 0;overflow-wrap:anywhere}
  p{font-size:clamp(19px,2.5vw,32px)}
  dl{margin:0;padding:24px;border:1px solid #fff4;border-radius:24px;background:#132a426e}
  dl:not([hidden]){display:flex;flex-wrap:wrap;gap:18px 40px;justify-content:space-between}
  dt{font-size:12px;letter-spacing:.12em;text-transform:uppercase}
  dd{margin:4px 0 0;font-size:18px;overflow-wrap:anywhere}
  footer{font-size:14px;text-shadow:0 1px 6px #081c30}
  a{color:inherit;text-underline-offset:3px}
</style>
<main>
  <header><svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="2" width="24" height="24" rx="8"/><path d="M14 2v24M2 14h24"/></svg>weatherpane
    <small>${replay ? 'Recorded forecast · 10 June 2020' : 'MET Norway · Locationforecast'}</small>
  </header>
  <article>
    <p><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path id="icon"/></svg>${place}</p>
    <h1 aria-live="polite">Loading forecast…</h1>
  </article>
  <dl hidden>
    <div><dt>Forecast from</dt><dd id="forecast"></dd></div>
    <div><dt>MET symbol</dt><dd id="symbol"></dd></div>
    <div><dt>Sky preset</dt><dd id="scene"></dd></div>
    <div><dt>Model updated</dt><dd id="updated"></dd></div>
  </dl>
  <footer>Weather data by <a href="https://api.met.no/">MET Norway</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, adapted to weatherpane scenes.</footer>
</main>
<script type="module">
  import {createSky, labels, weatherIcon} from '/sky.js'
  const $ = selector => document.querySelector(selector)
  const local = new Intl.DateTimeFormat('en-AU', {
    timeZone:'${replay ? 'Europe/Oslo' : 'Australia/Brisbane'}', day:'numeric', month:'short', hour:'2-digit', minute:'2-digit', timeZoneName:'short'
  })
  try {
    const response = await fetch('/weather')
    if (!response.ok) throw Error('Forecast unavailable')
    const data = await response.json()
    const sky = createSky($('main'), {...data, refraction:true})
    $('h1').textContent = labels[data.condition].en
    $('#icon').setAttribute('d', weatherIcon(data.condition, data.time === 'night'))
    $('#forecast').textContent = local.format(new Date(data.forecastTime))
    $('#symbol').textContent = data.symbolCode
    $('#scene').textContent = data.condition + ' · ' + data.time
    $('#updated').textContent = data.updatedAt ? local.format(new Date(data.updatedAt)) : 'Unknown'
    $('dl').hidden = false
    sky.attachGlass($('dl'))
  } catch (error) {
    $('h1').textContent = 'Forecast unavailable'
    console.error(error)
  }
</script></html>`

const server = createServer(async (req, res) => {
  if (req.method !== 'GET') return res.writeHead(405, {Allow:'GET'}).end()
  if (req.url === '/') return res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}).end(page)
  if (req.url === '/sky.js') return res.writeHead(200, {'Content-Type':'text/javascript'}).end(library)
  if (req.url !== '/weather') return res.writeHead(404).end()
  try {
    const data = replay
      ? sceneFromMet(saved, new Date(saved.properties.meta.updated_at))
      : await met.forecast({lat:-27.4698, lon:153.0251})
    res.writeHead(200, {'Content-Type':'application/json', 'Cache-Control':'no-store'}).end(JSON.stringify(data))
  } catch (error) {
    console.error(error.message)
    res.writeHead(502).end('Forecast unavailable')
  }
})
server.listen(Number(process.env.PORT ?? 3000), '127.0.0.1', () => {
  console.log('http://127.0.0.1:' + server.address().port)
})
