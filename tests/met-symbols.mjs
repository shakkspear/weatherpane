import {test} from 'node:test'
import assert from 'node:assert/strict'
import {labels} from 'weatherpane'
import {conditionFor} from '../src/met/symbols.js'

// Independent inventory from https://github.com/metno/weathericons/tree/main/weather
// Group the 20 fixed and 21 variable symbols by the scene expected without sunlight.
const fixed={
  over:['cloudy'],
  fog:['fog'],
  lightRain:['lightrain'],
  rain:['rain'],
  heavyRain:['heavyrain'],
  storm:['lightrainandthunder','rainandthunder','heavyrainandthunder'],
  mix:['lightsleet','sleet','heavysleet','lightsleetandthunder','sleetandthunder','heavysleetandthunder'],
  flurry:['lightsnow','lightsnowandthunder'],
  snow:['snow','snowandthunder'],
  heavySnow:['heavysnow','heavysnowandthunder']
}
const variable={
  clear:['clearsky','fair'],
  partly:['partlycloudy'],
  lightRain:['lightrainshowers'],
  rain:['rainshowers'],
  heavyRain:['heavyrainshowers'],
  storm:['lightrainshowersandthunder','rainshowersandthunder','heavyrainshowersandthunder'],
  mix:['lightsleetshowers','sleetshowers','heavysleetshowers',
    'lightssleetshowersandthunder','sleetshowersandthunder','heavysleetshowersandthunder'],
  flurry:['lightsnowshowers','lightssnowshowersandthunder'],
  snow:['snowshowers','snowshowersandthunder'],
  heavySnow:['heavysnowshowers','heavysnowshowersandthunder']
}

test('all 83 MET icon codes map to supported scenes',()=>{
  const codes=new Set()
  function check(code,expected){
    assert.equal(conditionFor(code),expected,code)
    assert.ok(Object.hasOwn(labels,expected),code)
    codes.add(code)
  }
  for(const [scene,bases] of Object.entries(fixed)){
    for(const base of bases)check(base,scene)
  }
  for(const [scene,bases] of Object.entries(variable)){
    for(const base of bases){
      const day={lightRain:'sunRain',rain:'sunRain',flurry:'sunSnow',snow:'sunSnow'}
      check(base+'_day',base.endsWith('showers') ? day[scene] ?? scene : scene)
      check(base+'_night',scene)
      check(base+'_polartwilight',scene)
    }
  }
  assert.equal(codes.size,83)
})

test('bare codes, additional suffixes and corrected spellings stay compatible',()=>{
  for(const [scene,bases] of Object.entries(variable)){
    for(const base of bases)assert.equal(conditionFor(base),scene,base)
  }
  for(const suffix of ['_day','_night','_polartwilight']){
    for(const [scene,bases] of Object.entries(fixed)){
      for(const base of bases)assert.equal(conditionFor(base+suffix),scene,base+suffix)
    }
    assert.equal(conditionFor('lightsnowshowersandthunder'+suffix),'flurry')
    assert.equal(conditionFor('lightsleetshowersandthunder'+suffix),'mix')
  }
})

test('unknown or malformed symbols fail explicitly',()=>{
  for(const code of [null,undefined,1,['rain'],'','__proto__','constructor_day',
    'tornado','tornado_night','snow_dawn','rainshowers_day_night']){
    assert.throws(()=>conditionFor(code),{name:'RangeError',message:/symbol_code/})
  }
})
