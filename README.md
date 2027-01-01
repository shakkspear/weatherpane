[![weatherpane · 26 weather conditions, 4 times of day](docs/skies-en.png)](https://shakkspear.github.io/weatherpane/)

**[▶ Try the live demo](https://shakkspear.github.io/weatherpane/)** · [中文](README.zh.md) · [104 skies](docs/grid.png)

A procedural sky for a browser container. Scrub through sunrise, watch snow collect on a panel, or let raindrops slide over your own UI. The core runs without runtime dependencies or network requests.

| Rain on glass | Thunderstorm (flashing light) |
| --- | --- |
| ![Water beads](docs/rain.gif) | [![Lightning](docs/storm.gif)](https://github.com/shakkspear/weatherpane/releases/download/v0.1.0/storm-wide-60.mp4) |
| Snow | Sunset |
| ![Snow](docs/snow.gif) | ![Sunset](docs/partly.gif) |

[Download the thunderstorm video (MP4, 1080p, 60 fps)](https://github.com/shakkspear/weatherpane/releases/download/v0.1.0/storm-wide-60.mp4)

## Try it

The demo opens in dark mode at 22:00 and randomly picks a thunderstorm or blizzard on each load. Set the initial weather with `w` and the time with `t` (sunrise, day, sunset, night). Try [a night storm](https://shakkspear.github.io/weatherpane/?w=storm&t=night) or [a daytime blizzard](https://shakkspear.github.io/weatherpane/?w=blizzard&t=day). The controls remain interactive.

Open the downloaded demo/index.html directly or copy it to a static host. For an application, serve the repository over HTTP and put this snippet in an HTML file at its root.

~~~html
<div id="sky" style="height:60vh;padding:3rem">
  <section style="background:#16304a66;border-radius:24px;padding:3rem;color:white">
    Watch the glass
  </section>
</div>
<script type="module">
  import {createSky} from './dist/index.js'
  const host = document.querySelector('#sky')
  const sky = createSky(host, {condition:'rain', time:'day', refraction:true})
  sky.attachGlass(host.querySelector('section'))
  host.onclick = () => sky.set({condition:'storm', hour:22})
  // When disposing the view, call sky.stop()
</script>
~~~

## API

- Give each instance a sized container. Use a translucent child with a pixel radius for glass. The library sets isolation and positions static elements, restoring inline values on detach or stop.
- `createSky(container, options?)` defaults to clear at noon. `set({condition, hour, time})` updates only supplied fields. Pass decimal hours from 0 to 24 or a key from `times` (sunrise, day, sunset, night). An explicit hour wins. Invalid values throw RangeError. These are reference hours, independent of location.
- `labels` maps condition keys to English and Chinese names. `weatherIcon(key, night)` returns SVG path data. `hourText(hour)` formats the clock.
- Creation options include `light` for a brighter palette, `refraction` for a second WebGL pass and `onTone({color, glass, ink})` for CSS color strings on paint or scene changes. Internal styles use the `--wp-` prefix.
- `attachGlass(element)` enables collisions and water. Call `detachGlass(element)` before removing a panel. `stop()` disposes the whole instance and can be called twice.
- Rain and snow follow browser animation callbacks (requestAnimationFrame), so a 120 Hz display can still run near 60 fps when Safari uses its default “Prefer Page Rendering Updates near 60fps” setting.
- `renderer` reports webgl or gradient. Without WebGL the sky is static. Lightning uses Canvas 2D when WebGPU is unavailable. `hdr` indicates an active high dynamic range renderer. Motion pauses in hidden tabs and respects reduced motion. Storm scenes can flash.
- With React installed, import `useSky` from `weatherpane/react` and call `const sky = useSky(containerRef, {condition:'snow'})`. The hook owns cleanup. Access `sky.current` in an effect after mounting.

## MET Norway forecasts (optional, Node.js)

The [local example](examples/met-server.mjs) serves a Brisbane sky at http://127.0.0.1:3000. After building, run `node examples/met-server.mjs --replay` for an offline preview using a [recorded Norwegian forecast](https://api.met.no/doc/ForecastJSON). For live data, an authorized person must first read, understand and accept [MET’s terms](https://api.met.no/doc/TermsOfService). Set `MET_USER_AGENT` to your real app name and contact URL or email, then run `node examples/met-server.mjs`. Never reuse someone else’s identity.

~~~js
// Server, Node 22. Reuse one client for every request.
import {createMet} from 'weatherpane/met'
const met = createMet({userAgent: process.env.MET_USER_AGENT})
const forecast = await met.forecast({lat: -27.4698, lon: 153.0251})
// Return forecast as JSON from your server's /weather route.
~~~

~~~js
// Browser
import {createSky} from 'weatherpane'
const response = await fetch('/weather')
if (!response.ok) throw Error('Forecast unavailable')
const forecast = await response.json()
createSky(document.querySelector('#sky'), forecast)
document.querySelector('#credit').textContent = forecast.attribution
~~~

The result includes `condition`, `time`, the original `symbolCode`, the period start (`forecastTime`), the model update (`updatedAt`, if supplied) and `attribution`. Display the credit with the sky. Weather data by [MET Norway](https://api.met.no/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), adapted to weatherpane scenes. This also covers the trimmed forecast fixture.

The [mapping](src/met/symbols.js) selects the closest preset for each MET symbol. A forecast cannot identify every effect, such as smoke. Sunrise and sunset span 30 minutes on either side of the local solar event. The closest event wins when those windows overlap. Use `sceneFromMet(feature, date)` from the same subpath to render a saved GeoJSON forecast at a given `Date`. A missing period or unknown symbol throws.

The client truncates coordinates to four decimals, shares concurrent downloads and caches up to 256 locations in memory. It honors `Expires` and waits at least three hours worldwide, including after failures, before rechecking a location. It sends `If-Modified-Since` when possible and reuses data on 304. A 429 pauses the client with increasing backoff and respects `Retry-After`. A 403 stops new downloads until you fix identification or access and recreate the client. Errors propagate without automatic retries or stale fallback.

Coordinate caches and traffic across processes and restarts. Keep the application below 20 requests per second and avoid synchronized polling. See [Locationforecast 2.0](https://api.met.no/weatherapi/locationforecast/2.0/documentation) for regional update intervals. The standalone demo never contacts MET.

## Development

Use Node 22 and install development dependencies with `npm install`. Run `npm run build` for the module, declarations and self-contained demo. With Playwright Chromium installed, `npm test` checks lifecycle and cleanup. The screenshot grid pairs two conditions per row in label order, each from sunrise to night.

MIT © Zephyr Chen

## Package integration

With the package installed, use `import {createSky} from 'weatherpane'` in a bundler. TypeScript supports NodeNext and Bundler resolution. The images above are stored in the repository. A supplied hour overrides time, so time is only validated when hour is omitted. Use string keys for condition and time.

For React, keep the container stable and wrap dynamic text in a child element so React can update it independently of the sky. Removing or replacing the host releases its renderer.

~~~jsx
import {useRef} from 'react'
import {useSky} from 'weatherpane/react'

export function View({condition}) {
  const host = useRef(null)
  useSky(host, {condition})
  return <section ref={host} style={{height:320}}><span>{condition}</span></section>
}
~~~
