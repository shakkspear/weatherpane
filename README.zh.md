[![weatherpane · 26 种天气，4 个时段](docs/skies-zh.png)](https://shakkspear.github.io/weatherpane/)

**[▶ 打开在线演示](https://shakkspear.github.io/weatherpane/)** · [English](README.md) · [104 格截图](docs/grid.png)

在网页容器里画出天空。拖动时间可以看日落，给自己的卡片挂上玻璃效果就能看雨珠滑落。核心零运行时依赖，不请求网络，也不接入实时天气。

| 玻璃雨珠 | 雷暴（含闪光） |
| --- | --- |
| ![水珠](docs/rain.gif) | [![闪电](docs/storm.gif)](https://github.com/shakkspear/weatherpane/releases/download/v0.1.0/storm-wide-60.mp4) |
| 降雪 | 日落 |
| ![雪](docs/snow.gif) | ![日落](docs/partly.gif) |

[下载雷暴视频（MP4，1080p，60 fps）](https://github.com/shakkspear/weatherpane/releases/download/v0.1.0/storm-wide-60.mp4)

## 快速使用

演示页默认使用深色模式，时间为 22:00，每次打开随机选择雷暴或暴雪。可用 `w` 指定初始天气，用 `t` 指定时段（sunrise、day、sunset、night），例如[夜间雷暴](https://shakkspear.github.io/weatherpane/?w=storm&t=night)或[白天暴雪](https://shakkspear.github.io/weatherpane/?w=blizzard&t=day)。打开后仍可手动切换。

下载后直接打开 demo/index.html，也可将这一个文件放到静态服务器。接入网页时，用 HTTP 提供仓库目录，在根目录的 HTML 中加入以下示例。点击天空可切换到夜间雷暴。

~~~html
<div id="sky" style="height:60vh;padding:3rem">
  <section style="background:#16304a66;border-radius:24px;padding:3rem;color:white">
    看玻璃上的雨珠
  </section>
</div>
<script type="module">
  import {createSky} from './dist/index.js'
  const host = document.querySelector('#sky')
  const sky = createSky(host, {condition:'rain', time:'day', refraction:true})
  sky.attachGlass(host.querySelector('section'))
  host.onclick = () => sky.set({condition:'storm', hour:22})
  // 页面卸载时调用 sky.stop()
</script>
~~~

## 接口

- 每个实例独占一个有尺寸的容器。玻璃卡片建议用半透明子元素，圆角用像素。库会设置层叠隔离和静态元素的定位，解绑或销毁时恢复原内联值。
- `createSky(container, options?)` 默认晴天正午。`set({condition, hour, time})` 只更新传入项。hour 取 0 到 24 的小数小时，优先于 time。time 可选 sunrise、day、sunset、night，参考时间见 `times`，不随地理位置变化。非法值抛出 RangeError。
- `labels` 列出 26 种天气键和中英文名。`weatherIcon(key, night)` 返回 SVG 路径，`hourText(hour)` 格式化时间。
- 初始化可用 `light` 提亮配色，`refraction` 开启第二层 WebGL 玻璃折射。`onTone({color, glass, ink})` 在初始化和场景变化时返回天空、玻璃和文字的 CSS 颜色。内部变量以 `--wp-` 开头。
- `attachGlass(element)` 让粒子碰撞卡片并附着水珠。移除卡片前调用 `detachGlass(element)`。销毁实例调用 `stop()`，可重复调用。
- 雨雪粒子跟随浏览器的动画回调（requestAnimationFrame）绘制，即使屏幕支持 120 Hz，Safari 默认优先以接近 60 fps 更新网页（Prefer Page Rendering Updates near 60fps），实际帧率还受负载影响。
- `renderer` 返回 webgl 或 gradient。缺少 WebGL 时显示静态渐变，缺少 WebGPU 时用 Canvas 2D 画闪电。`hdr` 表示高动态范围闪电渲染器是否激活。页面隐藏时暂停，遵循系统减少动态效果设置。雷暴含闪光。
- 已安装 React 时，从 `weatherpane/react` 导入 `useSky`，调用 `const sky = useSky(containerRef, {condition:'snow'})`。挂载后在 effect 中访问 `sky.current`，卸载时自动清理。

## 接入 MET Norway 预报（可选，仅 Node.js）

构建后运行 `node examples/met-server.mjs --replay`，打开 http://127.0.0.1:3000 就能离线回放[挪威的预报记录](https://api.met.no/doc/ForecastJSON)。要看布里斯班最新预报，先由有权限的人阅读、理解并接受 [MET 服务条款](https://api.met.no/doc/TermsOfService)，再把环境变量 `MET_USER_AGENT` 设为自己的真实应用名和联系网址或邮箱，运行 `node examples/met-server.mjs`。请勿借用别人的身份。完整代码见[本地示例](examples/met-server.mjs)。

~~~js
// 服务端，Node 22。所有请求共用同一个客户端。
import {createMet} from 'weatherpane/met'
const met = createMet({userAgent: process.env.MET_USER_AGENT})
const forecast = await met.forecast({lat: -27.4698, lon: 153.0251})
// 在服务端的 /weather 路由以 JSON 返回 forecast。
~~~

~~~js
// 浏览器
import {createSky} from 'weatherpane'
const response = await fetch('/weather')
if (!response.ok) throw Error('暂时无法获取预报')
const forecast = await response.json()
createSky(document.querySelector('#sky'), forecast)
document.querySelector('#credit').textContent = forecast.attribution
~~~

返回值含天气 `condition`、时段 `time`、原始天气码 `symbolCode`、预报起始时间 `forecastTime`、模型更新时间 `updatedAt`（如有）和署名 `attribution`。请在页面上展示署名。天气数据来自 [MET Norway](https://api.met.no/)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可映射为 weatherpane 场景。测试用的预报节选也采用该许可。

[映射表](src/met/symbols.js)为每个天气码选择最贴近的预设。仅凭这些码无法判断烟雾等所有效果。日出和日落时段各取当地太阳升落前后 30 分钟，重叠时取较近的一次。已有 GeoJSON 预报时，可从同一子路径导入 `sceneFromMet(feature, date)`，传入 `Date` 对象回放指定时刻。没有覆盖该时刻的预报或遇到未知天气码时会抛错。

客户端把经纬度截到小数点后四位，合并并发请求，在内存中缓存最多 256 个地点。遵守 `Expires`，全球统一至少隔 3 小时才重新请求同一地点，失败后也一样。收到有效的 `Last-Modified` 时，下次会用 `If-Modified-Since` 询问数据有无更新，收到 304 就复用缓存。429 会暂停整个客户端并逐次延长等待，遵守 `Retry-After`。403 会停止新下载，需检查身份和访问限制后重建客户端。失败会抛错，不自动重试或回退到过期预报。

多进程部署和服务重启时，请统一管理缓存与流量，确保整个应用每秒少于 20 次请求，避免集中轮询。各地区更新间隔见 [Locationforecast 2.0 文档](https://api.met.no/weatherapi/locationforecast/2.0/documentation)。原单文件演示页不会连接 MET。

## 开发

使用 Node 22，执行 `npm install` 安装开发依赖，`npm run build` 生成模块、类型声明和单文件演示。装好 Playwright Chromium 后运行 `npm test` 检查暂停和销毁。截图网格每行两种天气，按 labels 顺序排列，每组依次为日出、白天、日落、夜间。

MIT © Zephyr Chen

## 作为包接入

安装后在打包项目中使用 `import {createSky} from 'weatherpane'`。TypeScript 支持 NodeNext 和 Bundler 模块解析。上方图片存放在仓库中。condition 和 time 只接受字符串键，传入 hour 时会忽略 time，不校验被覆盖的值。

React 容器尽量保持稳定，**动态文字要放进子元素里**，让 React 单独更新文字，避免覆盖天空层。移除或替换宿主节点会释放旧渲染器。

~~~jsx
import {useRef} from 'react'
import {useSky} from 'weatherpane/react'

export function View({condition}) {
  const host = useRef(null)
  useSky(host, {condition})
  return <section ref={host} style={{height:320}}><span>{condition}</span></section>
}
~~~
