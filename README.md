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
