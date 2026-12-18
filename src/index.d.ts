export type Condition = 'clear' | 'partly' | 'mostly' | 'over' | 'drizzle' | 'lightRain' | 'rain' | 'heavyRain' | 'storm' | 'mix' | 'flurry' | 'snow' | 'heavySnow' | 'blizzard' | 'hail' | 'fog' | 'haze' | 'smoke' | 'dust' | 'wind' | 'hurricane' | 'hot' | 'cold' | 'sunRain' | 'sunSnow' | 'freeze'
export const name:string, prefix:string
export const labels:Record<Condition,{en:string,zh:string}>
export const times:Record<'sunrise'|'day'|'sunset'|'night',number>
export function hourText(hour:number):string
export function weatherIcon(kind:Condition,night:boolean):string
export interface Scene {condition?:Condition; hour?:number; time?:keyof typeof times}
export interface Tone {color:string;glass:string;ink:string}
export interface Options extends Scene {light?:boolean;refraction?:boolean;onTone?:(tone:Tone)=>void}
export interface Sky {
  readonly renderer:'webgl'|'gradient'
  readonly hdr:boolean
  set(scene:Scene):void
  attachGlass(el:HTMLElement):void
  detachGlass(el:HTMLElement):void
  stop():void
}
export function createSky(container:HTMLElement,options?:Options):Sky
