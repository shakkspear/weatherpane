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
