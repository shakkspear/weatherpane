// The painted weather: a low resolution WebGL sky, one shared particle canvas, and water beads on each glass panel.
import {makeBolt} from './bolt';
export const SUN=[4.72,18.63];
export const WX={
 clear:{name:'晴',
  sunrise:{sky:['#374877','#9990b0','#ffd3a0'],cloudCover:.08,cloudPxS:[2],rim:.84,veil:0,driftPxS:0,bodyAlpha:.99,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#0c5092','#447fbb','#75a9e0'],cloudCover:.08,cloudPxS:[2],rim:.55,veil:0,driftPxS:0,bodyAlpha:.99,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#274373','#70749f','#cba693'],cloudCover:.08,cloudPxS:[2],rim:.89,veil:0,driftPxS:0,bodyAlpha:.99,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#181730','#232641','#2c3b5a'],cloudCover:.08,cloudPxS:[4.3],rim:.18,veil:0,driftPxS:0,bodyAlpha:.99,haloRadiusH:.09,flareAlpha:0,stars:123,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 partly:{name:'局部多云',
  sunrise:{sky:['#6e6690','#464b70','#866580'],cloudCover:.34,cloudPxS:[2.5,5],rim:.75,veil:0,driftPxS:0,bodyAlpha:.88,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#8099ba','#4882bb','#a4c1e1'],cloudCover:.34,cloudPxS:[2.5,5],rim:.49,veil:0,driftPxS:0,bodyAlpha:.88,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#313e75','#ae6d8e','#f6a974'],cloudCover:.34,cloudPxS:[2.5,5],rim:.8,veil:0,driftPxS:0,bodyAlpha:.88,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#101027','#21243f','#2c3b5a'],cloudCover:.34,cloudPxS:[2.5,5],rim:.16,veil:0,driftPxS:0,bodyAlpha:.88,haloRadiusH:.09,flareAlpha:0,stars:98,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 mostly:{name:'大致多云',
  sunrise:{sky:['#303456','#28304e','#575174'],cloudCover:.67,cloudPxS:[1.5,3,6],rim:.47,veil:0,driftPxS:0,bodyAlpha:.55,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#7e9fc2','#3d7cbb','#64a2e0'],cloudCover:.67,cloudPxS:[1.5,3,6],rim:.3,veil:0,driftPxS:0,bodyAlpha:.55,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#343e68','#996b86','#dc9f7b'],cloudCover:.67,cloudPxS:[1.5,3,6],rim:.5,veil:0,driftPxS:0,bodyAlpha:.55,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#373854','#21243f','#2c3b5a'],cloudCover:.67,cloudPxS:[1.5,3,6],rim:.1,veil:0,driftPxS:0,bodyAlpha:.55,haloRadiusH:.09,flareAlpha:0,stars:38,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 over:{name:'阴',
  sunrise:{sky:['#414d62','#848a98','#c2aa9f'],cloudCover:.96,cloudPxS:[1,2,4],rim:.07,veil:0,driftPxS:0,bodyAlpha:.08,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#737e8b','#636e7b','#59646f'],cloudCover:.96,cloudPxS:[1,2,4],rim:.04,veil:0,driftPxS:0,bodyAlpha:.08,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#373d57','#7b697a','#b89184'],cloudCover:.96,cloudPxS:[1,2,4],rim:.07,veil:0,driftPxS:0,bodyAlpha:.08,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#2e3644','#242a35','#212937'],cloudCover:.96,cloudPxS:[1,2,4],rim:.01,veil:0,driftPxS:0,bodyAlpha:.08,haloRadiusH:.09,flareAlpha:0,stars:1,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 drizzle:{name:'毛毛雨',
  sunrise:{sky:['#3f4c66','#888b9d','#cfb29f'],cloudCover:.85,cloudPxS:[1,2,4],rim:.13,veil:.12,driftPxS:2.4,bodyAlpha:.16,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:75,speedPxS:310,tiltDeg:5,sizePx:6},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#3c5b7e','#819eb8','#c3d2da'],cloudCover:.85,cloudPxS:[1,2,4],rim:.09,veil:.12,driftPxS:2.4,bodyAlpha:.16,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:75,speedPxS:310,tiltDeg:5,sizePx:6},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#363d5e','#876a7f','#c79780'],cloudCover:.85,cloudPxS:[1,2,4],rim:.14,veil:.12,driftPxS:2.4,bodyAlpha:.16,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:75,speedPxS:310,tiltDeg:5,sizePx:6},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#182230','#182130','#1f2d3e'],cloudCover:.85,cloudPxS:[1,2,4],rim:.03,veil:.12,driftPxS:2.4,bodyAlpha:.16,haloRadiusH:.09,flareAlpha:0,stars:3,particles:{type:'rain',countPerMP:75,speedPxS:310,tiltDeg:5,sizePx:6},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 lightRain:{name:'小雨',
  sunrise:{sky:['#3f4b67','#898b9e','#d2b49f'],cloudCover:.83,cloudPxS:[1.5,3,6],rim:.2,veil:.08,driftPxS:3.5999999999999996,bodyAlpha:.23,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:110,speedPxS:540,tiltDeg:9,sizePx:13},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#3b5c80','#809fba','#c4d3dc'],cloudCover:.83,cloudPxS:[1.5,3,6],rim:.13,veil:.08,driftPxS:3.5999999999999996,bodyAlpha:.23,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:110,speedPxS:540,tiltDeg:9,sizePx:13},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#363d60','#8a6a80','#ca987f'],cloudCover:.83,cloudPxS:[1.5,3,6],rim:.21,veil:.08,driftPxS:3.5999999999999996,bodyAlpha:.23,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:110,speedPxS:540,tiltDeg:9,sizePx:13},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#0e1628','#212f47','#3d445e'],cloudCover:.83,cloudPxS:[1.5,3,6],rim:.04,veil:.08,driftPxS:3.5999999999999996,bodyAlpha:.23,haloRadiusH:.09,flareAlpha:0,stars:7,particles:{type:'rain',countPerMP:110,speedPxS:540,tiltDeg:9,sizePx:13},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 rain:{name:'中雨',
  sunrise:{sky:['#404c64','#868a9b','#caaf9f'],cloudCover:.9,cloudPxS:[2,4,8],rim:.06,veil:.12,driftPxS:4.8,bodyAlpha:.07,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:165,speedPxS:850,tiltDeg:3,sizePx:19},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8},
  day:{sky:['#919baa','#617388','#485668'],cloudCover:.9,cloudPxS:[2,4,8],rim:.04,veil:.12,driftPxS:4.8,bodyAlpha:.07,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:165,speedPxS:850,tiltDeg:3,sizePx:19},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8},
  sunset:{sky:['#363d5b','#826a7d','#c19581'],cloudCover:.9,cloudPxS:[2,4,8],rim:.06,veil:.12,driftPxS:4.8,bodyAlpha:.07,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:165,speedPxS:850,tiltDeg:3,sizePx:19},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8},
  night:{sky:['#181f2c','#182130','#1f2d3e'],cloudCover:.9,cloudPxS:[2,4,8],rim:.01,veil:.12,driftPxS:4.8,bodyAlpha:.07,haloRadiusH:.09,flareAlpha:0,stars:1,particles:{type:'rain',countPerMP:165,speedPxS:850,tiltDeg:3,sizePx:19},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8}},
 heavyRain:{name:'大雨',
  sunrise:{sky:['#3e4a5d','#6d7685','#988c8b'],cloudCover:.99,cloudPxS:[3,6,12],rim:0,veil:.23,driftPxS:7.199999999999999,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:305,speedPxS:955,tiltDeg:17,sizePx:30},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8},
  day:{sky:['#405164','#707f90','#98a5ad'],cloudCover:.99,cloudPxS:[3,6,12],rim:0,veil:.23,driftPxS:7.199999999999999,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:305,speedPxS:955,tiltDeg:17,sizePx:30},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8},
  sunset:{sky:['#373e55','#655e6e','#917b78'],cloudCover:.99,cloudPxS:[3,6,12],rim:0,veil:.23,driftPxS:7.199999999999999,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:305,speedPxS:955,tiltDeg:17,sizePx:30},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8},
  night:{sky:['#131a2a','#263244','#384358'],cloudCover:.99,cloudPxS:[3,6,12],rim:0,veil:.23,driftPxS:7.199999999999999,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:305,speedPxS:955,tiltDeg:17,sizePx:30},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:8}},
 storm:{name:'雷暴',
  sunrise:{sky:['#394358','#686f7f','#938486'],cloudCover:1,cloudPxS:[3.5,7,14],rim:0,veil:.22,driftPxS:8.4,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:245,speedPxS:870,tiltDeg:21,sizePx:26},splashChance:.14,snowCapPx:0,flashIntervalS:[7.2,8.4],glassDropsMax:8},
  day:{sky:['#3c495e','#6a778a','#939da7'],cloudCover:1,cloudPxS:[3.5,7,14],rim:0,veil:.22,driftPxS:8.4,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:245,speedPxS:870,tiltDeg:21,sizePx:26},splashChance:.14,snowCapPx:0,flashIntervalS:[7.2,8.4],glassDropsMax:8},
  sunset:{sky:['#32374f','#5f5769','#8b7373'],cloudCover:1,cloudPxS:[3.5,7,14],rim:0,veil:.22,driftPxS:8.4,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:245,speedPxS:870,tiltDeg:21,sizePx:26},splashChance:.14,snowCapPx:0,flashIntervalS:[7.2,8.4],glassDropsMax:8},
  night:{sky:['#111728','#252f43','#364156'],cloudCover:1,cloudPxS:[3.5,7,14],rim:0,veil:.22,driftPxS:8.4,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:245,speedPxS:870,tiltDeg:21,sizePx:26},splashChance:.14,snowCapPx:0,flashIntervalS:[7.2,8.4],glassDropsMax:8}},
 mix:{name:'雨夹雪',
  sunrise:{sky:['#414c63','#858a99','#c5ab9f'],cloudCover:.94,cloudPxS:[2,4,8],rim:0,veil:.15,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'mix',countPerMP:142,speedPxS:420,tiltDeg:15,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#425872','#8499ad','#c0ccd2'],cloudCover:.94,cloudPxS:[2,4,8],rim:0,veil:.15,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'mix',countPerMP:142,speedPxS:420,tiltDeg:15,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#373d58','#7d697b','#bb9283'],cloudCover:.94,cloudPxS:[2,4,8],rim:0,veil:.15,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'mix',countPerMP:142,speedPxS:420,tiltDeg:15,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#0f1627','#243045','#3a435a'],cloudCover:.94,cloudPxS:[2,4,8],rim:0,veil:.15,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'mix',countPerMP:142,speedPxS:420,tiltDeg:15,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 flurry:{name:'小雪',
  sunrise:{sky:['#697793','#a4a7bc','#decab9'],cloudCover:.72,cloudPxS:[1,2,4],rim:.33,veil:.09,driftPxS:2.4,bodyAlpha:.39,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:63,speedPxS:44,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:1,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#6386ac','#98b8d5','#cfdfeb'],cloudCover:.72,cloudPxS:[1,2,4],rim:.22,veil:.09,driftPxS:2.4,bodyAlpha:.39,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:63,speedPxS:44,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:1,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#636d8f','#a98fa5','#dab39f'],cloudCover:.72,cloudPxS:[1,2,4],rim:.35,veil:.09,driftPxS:2.4,bodyAlpha:.39,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:63,speedPxS:44,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:1,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#1e293c','#304059','#4e546f'],cloudCover:.72,cloudPxS:[1,2,4],rim:.07,veil:.09,driftPxS:2.4,bodyAlpha:.39,haloRadiusH:.09,flareAlpha:0,stars:19,particles:{type:'snow',countPerMP:63,speedPxS:44,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:1,flashIntervalS:null,glassDropsMax:0}},
 snow:{name:'中雪',
  sunrise:{sky:['#6b788f','#9fa5b6','#d1c0b9'],cloudCover:.89,cloudPxS:[1.5,3,6],rim:.04,veil:.16,driftPxS:3.5999999999999996,bodyAlpha:.05,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:210,speedPxS:205,tiltDeg:4,sizePx:4},splashChance:0,snowCapPx:2,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#92a8c6','#69819b','#627a94'],cloudCover:.89,cloudPxS:[1.5,3,6],rim:.03,veil:.16,driftPxS:3.5999999999999996,bodyAlpha:.05,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:210,speedPxS:205,tiltDeg:4,sizePx:4},splashChance:0,snowCapPx:2,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#646d88','#9c8ea0','#caada3'],cloudCover:.89,cloudPxS:[1.5,3,6],rim:.04,veil:.16,driftPxS:3.5999999999999996,bodyAlpha:.05,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:210,speedPxS:205,tiltDeg:4,sizePx:4},splashChance:0,snowCapPx:2,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#2d3345','#24293e','#232d43'],cloudCover:.89,cloudPxS:[1.5,3,6],rim:.01,veil:.16,driftPxS:3.5999999999999996,bodyAlpha:.05,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:210,speedPxS:205,tiltDeg:4,sizePx:4},splashChance:0,snowCapPx:2,flashIntervalS:null,glassDropsMax:0}},
 heavySnow:{name:'大雪',
  sunrise:{sky:['#707c8f','#9ea7b5','#cabdbb'],cloudCover:.98,cloudPxS:[2,4,8],rim:0,veil:.29,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:254,speedPxS:215,tiltDeg:22,sizePx:4},splashChance:0,snowCapPx:6,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#728397','#a0b0c1','#c8d4dd'],cloudCover:.98,cloudPxS:[2,4,8],rim:0,veil:.29,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:254,speedPxS:215,tiltDeg:22,sizePx:4},splashChance:0,snowCapPx:6,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#697186','#9690a0','#c2aca8'],cloudCover:.98,cloudPxS:[2,4,8],rim:0,veil:.29,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:254,speedPxS:215,tiltDeg:22,sizePx:4},splashChance:0,snowCapPx:6,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#232a3a','#364255','#495368'],cloudCover:.98,cloudPxS:[2,4,8],rim:0,veil:.29,driftPxS:4.8,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:254,speedPxS:215,tiltDeg:22,sizePx:4},splashChance:0,snowCapPx:6,flashIntervalS:null,glassDropsMax:0}},
 blizzard:{name:'暴雪',
  sunrise:{sky:['#9ba8b9','#b7c2d1','#d1cfd5'],cloudCover:1,cloudPxS:[6.5,13,26],rim:0,veil:.56,driftPxS:15.6,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:330,speedPxS:245,tiltDeg:65,sizePx:3},splashChance:0,snowCapPx:5,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#9dacbd','#b9c7d7','#d1dee9'],cloudCover:1,cloudPxS:[6.5,13,26],rim:0,veil:.56,driftPxS:15.6,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:330,speedPxS:245,tiltDeg:65,sizePx:3},splashChance:0,snowCapPx:5,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#97a1b4','#b2b4c4','#ccc5c9'],cloudCover:1,cloudPxS:[6.5,13,26],rim:0,veil:.56,driftPxS:15.6,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:330,speedPxS:245,tiltDeg:65,sizePx:3},splashChance:0,snowCapPx:5,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#353d4d','#475265','#566276'],cloudCover:1,cloudPxS:[6.5,13,26],rim:0,veil:.56,driftPxS:15.6,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:330,speedPxS:245,tiltDeg:65,sizePx:3},splashChance:0,snowCapPx:5,flashIntervalS:null,glassDropsMax:0}},
 hail:{name:'冰雹',
  sunrise:{sky:['#414c63','#858a99','#c5ab9f'],cloudCover:.94,cloudPxS:[2.5,5,10],rim:.01,veil:.1,driftPxS:6,bodyAlpha:.02,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'ice',countPerMP:96,speedPxS:760,tiltDeg:13,sizePx:5},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#425872','#8499ad','#c0ccd2'],cloudCover:.94,cloudPxS:[2.5,5,10],rim:.01,veil:.1,driftPxS:6,bodyAlpha:.02,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'ice',countPerMP:96,speedPxS:760,tiltDeg:13,sizePx:5},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#373d58','#7d697b','#bb9283'],cloudCover:.94,cloudPxS:[2.5,5,10],rim:.01,veil:.1,driftPxS:6,bodyAlpha:.02,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'ice',countPerMP:96,speedPxS:760,tiltDeg:13,sizePx:5},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#0f1627','#243045','#3a435a'],cloudCover:.94,cloudPxS:[2.5,5,10],rim:0,veil:.1,driftPxS:6,bodyAlpha:.02,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'ice',countPerMP:96,speedPxS:760,tiltDeg:13,sizePx:5},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 fog:{name:'雾',
  sunrise:{sky:['#aab3c0','#c5c9d2','#e0d9d0'],cloudCover:.65,cloudPxS:[.5,1,2],rim:0,veil:.68,driftPxS:1.2,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#a7bbcc','#bed1de','#d8e2e7'],cloudCover:.65,cloudPxS:[.5,1,2],rim:0,veil:.68,driftPxS:1.2,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#a7b0bf','#c8bec8','#decfc4'],cloudCover:.65,cloudPxS:[.5,1,2],rim:0,veil:.68,driftPxS:1.2,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#394254','#48566d','#646880'],cloudCover:.65,cloudPxS:[.5,1,2],rim:0,veil:.68,driftPxS:1.2,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 haze:{name:'霾',
  sunrise:{sky:['#85848f','#b6a9ad','#e9caa6'],cloudCover:.3,cloudPxS:[1,2],rim:.37,veil:.48,driftPxS:1.2,bodyAlpha:.43,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#7b94ad','#a5bbc8','#d4d8d4'],cloudCover:.3,cloudPxS:[1,2],rim:.24,veil:.48,driftPxS:1.2,bodyAlpha:.43,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#817f90','#c3979d','#e9b68f'],cloudCover:.3,cloudPxS:[1,2],rim:.39,veil:.48,driftPxS:1.2,bodyAlpha:.43,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#353433','#4e4e4b','#31312f'],cloudCover:.3,cloudPxS:[1,2],rim:.08,veil:.48,driftPxS:1.2,bodyAlpha:.43,haloRadiusH:.09,flareAlpha:0,stars:23,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 smoke:{name:'烟',
  sunrise:{sky:['#715f60','#967b76','#bb9372'],cloudCover:.44,cloudPxS:[2,4],rim:.18,veil:.6,driftPxS:2.4,bodyAlpha:.21,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#6b6a74','#8a8889','#ad9e93'],cloudCover:.44,cloudPxS:[2,4],rim:.11,veil:.6,driftPxS:2.4,bodyAlpha:.21,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#6e5b5f','#9e6d6a','#ba8461'],cloudCover:.44,cloudPxS:[2,4],rim:.19,veil:.6,driftPxS:2.4,bodyAlpha:.21,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#252633','#333a4e','#554e63'],cloudCover:.44,cloudPxS:[2,4],rim:.04,veil:.6,driftPxS:2.4,bodyAlpha:.21,haloRadiusH:.09,flareAlpha:0,stars:5,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 dust:{name:'沙尘',
  sunrise:{sky:['#95765a','#b8906f','#dca76b'],cloudCover:.4,cloudPxS:[9.5,19],rim:.19,veil:.62,driftPxS:11.4,bodyAlpha:.22,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'grit',countPerMP:66,speedPxS:146,tiltDeg:80,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#8f816e','#ad9d82','#ceb18b'],cloudCover:.4,cloudPxS:[9.5,19],rim:.12,veil:.62,driftPxS:11.4,bodyAlpha:.22,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'grit',countPerMP:66,speedPxS:146,tiltDeg:80,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#92715a','#c18363','#dc995a'],cloudCover:.4,cloudPxS:[9.5,19],rim:.2,veil:.62,driftPxS:11.4,bodyAlpha:.22,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'grit',countPerMP:66,speedPxS:146,tiltDeg:80,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#302e33','#3f414d','#615562'],cloudCover:.4,cloudPxS:[9.5,19],rim:.04,veil:.62,driftPxS:11.4,bodyAlpha:.22,haloRadiusH:.09,flareAlpha:0,stars:6,particles:{type:'grit',countPerMP:66,speedPxS:146,tiltDeg:80,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 wind:{name:'大风',
  sunrise:{sky:['#394973','#958fac','#f4cba0'],cloudCover:.41,cloudPxS:[12,24],rim:.67,veil:.04,driftPxS:14.399999999999999,bodyAlpha:.79,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#2966a7','#76b0dd','#cfe6f4'],cloudCover:.41,cloudPxS:[12,24],rim:.44,veil:.04,driftPxS:14.399999999999999,bodyAlpha:.79,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#313e73','#aa6c8d','#f2a775'],cloudCover:.41,cloudPxS:[12,24],rim:.71,veil:.04,driftPxS:14.399999999999999,bodyAlpha:.79,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#09091e','#232843','#2d3c5b'],cloudCover:.41,cloudPxS:[12,24],rim:.14,veil:.04,driftPxS:14.399999999999999,bodyAlpha:.79,haloRadiusH:.09,flareAlpha:0,stars:78,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 hurricane:{name:'飓风',
  sunrise:{sky:['#344251','#5b6671','#7e7777'],cloudCover:1,cloudPxS:[8,16,32],rim:0,veil:.4,driftPxS:19.2,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:315,speedPxS:1070,tiltDeg:49,sizePx:32},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#374756','#5d6d7a','#7e8c92'],cloudCover:1,cloudPxS:[8,16,32],rim:0,veil:.4,driftPxS:19.2,bodyAlpha:0,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:315,speedPxS:1070,tiltDeg:49,sizePx:32},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#2e384a','#54535f','#786967'],cloudCover:1,cloudPxS:[8,16,32],rim:0,veil:.4,driftPxS:19.2,bodyAlpha:0,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:315,speedPxS:1070,tiltDeg:49,sizePx:32},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#121929','#243042','#354154'],cloudCover:1,cloudPxS:[8,16,32],rim:0,veil:.4,driftPxS:19.2,bodyAlpha:0,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:315,speedPxS:1070,tiltDeg:49,sizePx:32},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 hot:{name:'酷热',
  sunrise:{sky:['#374877','#a796a7','#ffcd93'],cloudCover:.05,cloudPxS:[1],rim:.8,veil:.06,driftPxS:.6,bodyAlpha:.94,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#f3d68d','#62bfd0','#1379be'],cloudCover:.05,cloudPxS:[1],rim:.52,veil:.06,driftPxS:.6,bodyAlpha:.94,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#303e79','#bf788d','#ffb172'],cloudCover:.05,cloudPxS:[1],rim:.84,veil:.06,driftPxS:.6,bodyAlpha:.94,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#08152e','#233352','#59526c'],cloudCover:.05,cloudPxS:[1],rim:.17,veil:.06,driftPxS:.6,bodyAlpha:.94,haloRadiusH:.09,flareAlpha:0,stars:110,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 cold:{name:'严寒',
  sunrise:{sky:['#56709b','#9ca5c5','#e6d5ba'],cloudCover:.16,cloudPxS:[2],rim:.77,veil:.07,driftPxS:1.2,bodyAlpha:.9,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#4888c7','#81bfed','#c7e7fc'],cloudCover:.16,cloudPxS:[2],rim:.5,veil:.07,driftPxS:1.2,bodyAlpha:.9,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#50699c','#b08bae','#e6b898'],cloudCover:.16,cloudPxS:[2],rim:.81,veil:.07,driftPxS:1.2,bodyAlpha:.9,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#111c39','#29365d','#745577'],cloudCover:.16,cloudPxS:[2],rim:.16,veil:.07,driftPxS:1.2,bodyAlpha:.9,haloRadiusH:.09,flareAlpha:0,stars:102,particles:{type:'-',countPerMP:0,speedPxS:0,tiltDeg:0,sizePx:0},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 sunRain:{name:'太阳雨',
  sunrise:{sky:['#394973','#958fab','#f3cba0'],cloudCover:.42,cloudPxS:[3,6],rim:.67,veil:.04,driftPxS:3.5999999999999996,bodyAlpha:.78,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:76,speedPxS:550,tiltDeg:8,sizePx:12},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#2966a7','#76afdc','#cfe6f4'],cloudCover:.42,cloudPxS:[3,6],rim:.43,veil:.04,driftPxS:3.5999999999999996,bodyAlpha:.78,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'rain',countPerMP:76,speedPxS:550,tiltDeg:8,sizePx:12},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#313e72','#aa6c8d','#f1a775'],cloudCover:.42,cloudPxS:[3,6],rim:.71,veil:.04,driftPxS:3.5999999999999996,bodyAlpha:.78,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:76,speedPxS:550,tiltDeg:8,sizePx:12},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#09152d','#1b2e4e','#464668'],cloudCover:.42,cloudPxS:[3,6],rim:.14,veil:.04,driftPxS:3.5999999999999996,bodyAlpha:.78,haloRadiusH:.09,flareAlpha:0,stars:77,particles:{type:'rain',countPerMP:76,speedPxS:550,tiltDeg:8,sizePx:12},splashChance:.14,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 sunSnow:{name:'晴雪',
  sunrise:{sky:['#667699','#aaa9c2','#efd5ba'],cloudCover:.4,cloudPxS:[2,4],rim:.68,veil:.04,driftPxS:2.4,bodyAlpha:.8,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:47,speedPxS:50,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#5b8bbf','#93c1e6','#d4e8f7'],cloudCover:.4,cloudPxS:[2,4],rim:.44,veil:.04,driftPxS:2.4,bodyAlpha:.8,haloRadiusH:.19,flareAlpha:.045,stars:0,particles:{type:'snow',countPerMP:47,speedPxS:50,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#616e99','#ba8fac','#eeba9a'],cloudCover:.4,cloudPxS:[2,4],rim:.72,veil:.04,driftPxS:2.4,bodyAlpha:.8,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'snow',countPerMP:47,speedPxS:50,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#1c283f','#2c3e5d','#535575'],cloudCover:.4,cloudPxS:[2,4],rim:.14,veil:.04,driftPxS:2.4,bodyAlpha:.8,haloRadiusH:.09,flareAlpha:0,stars:80,particles:{type:'snow',countPerMP:47,speedPxS:50,tiltDeg:8,sizePx:2},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}},
 freeze:{name:'冻雨',
  sunrise:{sky:['#414c63','#858a9a','#c6ac9f'],cloudCover:.93,cloudPxS:[1.25,2.5,5],rim:.01,veil:.12,driftPxS:3,bodyAlpha:.02,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:108,speedPxS:590,tiltDeg:11,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  day:{sky:['#415973','#8399ae','#c0cdd3'],cloudCover:.93,cloudPxS:[1.25,2.5,5],rim:.01,veil:.12,driftPxS:3,bodyAlpha:.02,haloRadiusH:.19,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:108,speedPxS:590,tiltDeg:11,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  sunset:{sky:['#373d59','#7f6a7b','#bc9382'],cloudCover:.93,cloudPxS:[1.25,2.5,5],rim:.01,veil:.12,driftPxS:3,bodyAlpha:.02,haloRadiusH:.29,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:108,speedPxS:590,tiltDeg:11,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0},
  night:{sky:['#0f1627','#233045','#3a445b'],cloudCover:.93,cloudPxS:[1.25,2.5,5],rim:0,veil:.12,driftPxS:3,bodyAlpha:.02,haloRadiusH:.09,flareAlpha:0,stars:0,particles:{type:'rain',countPerMP:108,speedPxS:590,tiltDeg:11,sizePx:12},splashChance:0,snowCapPx:0,flashIntervalS:null,glassDropsMax:0}}
};
// skyFps and starFps are the saving rates. While brisk, the clouds are painted often enough that none moves more than cloudStep pixels at a time.
const BUDGET={skyMaxPixels:230400,skyFps:20,cloudStep:.2,starFps:30,maxParticles:420,fxMaxPixels:1600000,paneMaxPixels:4e6};
const [rise,set]=SUN;
const KEYS=[[0,'night'],[rise-1.4,'night'],[rise,'sunrise'],[rise+2,'day'],[set-2,'day'],[set,'sunset'],[set+1.6,'night'],[24,'night']];
const clamp=x=>Math.min(1,Math.max(0,x)),blend=(a,b,t)=>a+(b-a)*t;
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);

function sample(wx,h){
  const i=KEYS.findIndex(([v],i)=>i&&v>=h),[a,k]=KEYS[i-1],[b,l]=KEYS[i];
  const u=clamp((h-a)/(b-a)),t=u*u*(3-2*u),A=WX[wx][k],B=WX[wx][l];
  const lerp=(x,y)=>blend(x,y,t),p={...A};
  for(const key in A)if(typeof A[key]==='number')p[key]=lerp(A[key],B[key]);
  p.colors=A.sky.map((s,j)=>rgb(s).map((x,m)=>lerp(x,rgb(B.sky[j])[m])));
  if(wx==='clear'){
    const shade=lerp(+(k==='night'),+(l==='night'));
    p.colors[0]=p.colors[0].map((v,i)=>blend(v,[.035,.032,.101][i],shade));
  }
  p.light=lerp(+(k==='day'),+(l==='day'));
  p.dark=lerp(+(k==='night'),+(l==='night'));
  if(wx==='flurry'){
    const night=WX.snow.night.sky;
    p.colors=p.colors.map((v,i)=>v.map((c,j)=>blend(c,rgb(night[i])[j],.76*p.dark)));
  }
  // How far sideways the storm drives water across the glass, per unit down. Only a hurricane is strong enough.
  p.gust=wx==='hurricane'?Math.tan(A.particles.tiltDeg*Math.PI/180):0;
  p.progress=clamp((h-rise)/(set-rise));
  p.speeds=[0,1,2].map(j=>lerp(A.cloudPxS[j]??A.cloudPxS.at(-1),B.cloudPxS[j]??B.cloudPxS.at(-1)));
  return p;
}
const layer=()=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');return c;};

// A detached canvas can still receive a pending restoration. Keep only its
// context, never the scene, until the browser delivers that one event.
export function releaseWebGL(gl){
  if(!gl)return;
  const release=()=>gl.getExtension('WEBGL_lose_context')?.loseContext();
  if(gl.isContextLost())gl.canvas.addEventListener('webglcontextrestored',release,{once:true});
  else release();
}

// wall holds the two full-screen canvases. scene is {wx, solar, anim}: the family, a function giving the hour on the
// reference day, and whether anything may move. onTone gets the painted sky as 24x15 RGBA after every explicit change.
export function makeSky(wall,scene,onTone,panels,reconcile){
  // Canvases are created here because a context released by stop() can never be used again on the same element.
  const gc=layer(),fc=layer();wall.append(gc,fc);
  const cx=fc.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)'),off=new AbortController();
  let stopped=false,seed=435;
  const rand=()=>(seed=seed*16807%2147483647)/2147483647;
  // A repeating noise lattice. Each octave rotates to avoid visible grid axes.
  const lattice=Uint8Array.from({length:65536},()=>rand()*256);
  let W=0,H=0,dpr=0,scale,p,family=scene.wx,drops=[],traces=[],time=0,quality=1,gl=null;
  function renderer(){
    const g=gl=gc.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
    if(!g)return null;
    const program=g.createProgram();
    function shader(type,src){
      const sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);
      if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
      g.attachShader(program,sh);
    }
    shader(g.VERTEX_SHADER,`attribute vec2 pos; varying vec2 uv;
   void main(){uv=pos*vec2(.5,-.5)+.5;gl_Position=vec4(pos,0.,1.);}`);
    shader(g.FRAGMENT_SHADER,`precision highp float;
   varying vec2 uv;
   uniform sampler2D lattice;
   uniform vec3 topC,midC,endC,offsets;
   uniform vec4 light,weather,body,air;
   float noiseAt(vec2 p){
     vec2 f=fract(p);
     return texture2D(lattice,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
   }
   float field(vec2 q){
     mat2 r=mat2(1.68,1.21,-1.21,1.68);
     float f=0.,w=.52;
     for(int j=0;j<6;j++){f+=w*noiseAt(q);q=r*q+9.2;w*=.5;}
     return f;
   }
   void main(){
     float y=uv.y,aspect=light.x,day=light.y,night=light.z,dusk=1.-day-night;
     float cover=weather.x, thick=smoothstep(.70,.95,cover);
     vec2 xy=vec2(uv.x*aspect,y);
     vec3 col=mix(mix(topC,midC,min(y/.52,1.)),endC,max(0.,(y-.52)/.48));
     float broken=smoothstep(.2,.32,cover)*(1.-smoothstep(.68,.82,cover))*(1.-smoothstep(.1,.3,weather.z));
     col=mix(col,mix(vec3(.035,.035,.105),vec3(.09,.29,.52),day),broken*(day+night)*pow(1.-y,5.));
     vec2 source=vec2((.125+.74*light.w*light.w)*aspect,.91-.902*sin(3.14159*light.w));
     vec2 moon=vec2(.76*aspect,.106);
     vec2 ray=xy-source;
     float d=length(ray),m=length(xy-moon);
     vec3 sun=vec3(1.,.91,.76);
     col+=body.x*body.x*day*(sun*(.44*exp(-d/body.y)+.43*exp(-d*30.)+.75*(1.-smoothstep(.019,.028,d)))
       +body.z*exp(-abs(d-.36)*26.)*(1.+cos(360.*d+vec3(0.,2.,4.))));
     col+=body.x*dusk*vec3(.19,.092,.03)*exp(-d*3.);
     float crescent=(1.-smoothstep(.035,.039,m))*smoothstep(.037,.041,length(xy-moon-vec2(.009,-.008)));
     col+=body.x*(1.-day)*(1.-smoothstep(.15,.32,weather.z))*(1.-.83*night)*vec3(.88,.91,1.)*(crescent*.44+.105*exp(-m*14.));
     vec2 dir=normalize(mix(source,moon,night)-xy+vec2(.0001));
     if(cover<.19&&y<.26){
       float silk=field(vec2(xy.x*3.+offsets.x*3.,y*24.+xy.x*3.));
       col+=smoothstep(.45,.79,silk)*(.105-.03*night)*(1.-smoothstep(.0,.21,y));
     }
     if(y<.49 && cover>.02){
       for(int j=0;j<3;j++){
         float z=float(j);
         vec2 q=(xy+vec2(offsets[j],0.))*vec2(3.9+z,3.85+z)+z*33.;
         float f=field(q);
         float gaps=1.-smoothstep(.42,.7,cover);
         float cluster=sin(8.5*(uv.x+offsets.y/aspect)+1.1);
         float height=.11+.18*cover-.032*z+.13*gaps*cluster;
         height+=.105*(noiseAt(vec2(xy.x*3.1+offsets[j]*3.1,z+2.))-.5);
         float density=f-.604+.26*cover+.09*gaps*cluster-smoothstep(height-.10,height+.15,y)*.68;
         float alpha=smoothstep(-.055,.09,density)*smoothstep(.045,.29,cover);
         float rim=clamp((f-field(q+dir*.19))*2.7+.32,0.,1.);
         float value=.17+.82*f+.52*rim*weather.y-.48*y;
         vec3 tint=day*vec3(.98,.995,1.06)+night*vec3(.275,.265,.40)+dusk*vec3(.73,.55,.81);
         vec3 cloud=mix(tint*value,topC*(.34+1.09*value),thick);
         cloud+=vec3(.50,.51,.62)*air.z*f*exp(-4.5*length((xy-vec2(air.w*aspect,.05))*vec2(.8,1.5)));
         col=mix(col,cloud,alpha*(.58+.12*z)*(1.-smoothstep(.36,.48,weather.z)));
       }
     }
     if(weather.z>.001){
       float fog=field(vec2((xy.x+weather.w)*2.3,y*5.2));
       col+=weather.z*(fog-.48)*(.53-.30*night);
     }
     gl_FragColor=vec4(col,1.);
   }`);    g.linkProgram(program);
    if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));
    g.useProgram(program);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    const loc=g.getAttribLocation(program,'pos');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);
    g.bindTexture(g.TEXTURE_2D,g.createTexture());
    g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,256,256,0,g.LUMINANCE,g.UNSIGNED_BYTE,lattice);
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
    const u={};for(const key of ['topC','midC','endC','light','weather','body','air','offsets'])u[key]=g.getUniformLocation(program,key);
    return ()=>{
      g.viewport(0,0,gc.width,gc.height);
      ['topC','midC','endC'].forEach((key,i)=>g.uniform3fv(u[key],p.colors[i]));
      g.uniform4f(u.light,W/H,p.light,p.dark,p.progress);
      g.uniform4f(u.weather,p.cloudCover,p.rim,p.veil,time*p.driftPxS/H);
      g.uniform4f(u.body,p.bodyAlpha,p.haloRadiusH,p.flareAlpha,0);
      const [glow,at]=inCloud();g.uniform4f(u.air,0,0,glow,at);
      g.uniform3fv(u.offsets,p.speeds.map(s=>s*time/H));
      g.drawArrays(g.TRIANGLES,0,3);
    };
  }
  function init(){
    try{return renderer();}catch(error){console.warn('Weather GPU fallback',error);return null;}
  }
  let render=init();gc.hidden=!render;
  const stars=Array.from({length:220},()=>[rand(),.02+rand()**1.4*.56,.50+rand()*.76]);

  // After each explicit change, read the painted sky once so the glass can take its colour.
  let due=true,tonePixels;
  // With refraction enabled, the glass is drawn from these two layers. tap(layer, canvas) runs right after each repaint.
  let tap=null;
  const mini=document.createElement('canvas').getContext('2d',{willReadFrequently:true});mini.canvas.width=24;mini.canvas.height=15;
  function tone(){
    due=false;
    if(render){mini.drawImage(gc,0,0,24,15);tonePixels=mini.getImageData(0,0,24,15).data;}
    else tonePixels=Uint8ClampedArray.from({length:1440},(_,i)=>{const y=Math.floor(i/96)/14*2,k=Math.min(1,Math.floor(y)),c=i%4;return c===3?255:255*blend(p.colors[k][c],p.colors[k+1][c],y-k);});
  }
  function sky(){
    if(render){wall.style.background="";render();}
    else wall.style.background='linear-gradient('+p.colors.map(c=>'rgb('+c.map(v=>Math.round(v*255))+')').join()+')';
    if(due)tone();
    tap?.('sky',render?gc:null);
  }

  // Panels come and go with the page. Check positions periodically as layout can move without a resize.
  let measured=0,watched=[],solid=[],stale=true;
  const sizes=new ResizeObserver(()=>queue());
  function sync(){
    for(const [el,q] of panes)if(panels.has(el)&&el.isConnected&&q.c.parentNode!==el)el.append(q.c);
    const next=[...panels];
    if(next.length===watched.length&&next.every((el,i)=>el===watched[i]))return;
    const old=new Set(watched);
    for(const el of next)if(!old.delete(el))sizes.observe(el);
    // A hidden tab won't measure or draw again until it becomes visible.
    for(const el of old){
      sizes.unobserve(el);
      const q=panes.get(el);if(q)drop(el,q);
      hot?.detach(el);
    }
    if(old.size){solid=solid.filter(r=>!old.has(r.el));traces=[];cut=framed=null;}
    watched=next;queue();
  }
  function measure(){
    stale=false;measured=performance.now();
    const box=watched.length&&wall.getBoundingClientRect();
    const wet=wetOf(),next=[];
    for(const el of watched){
      const rect=el.getBoundingClientRect(),r={width:rect.width,height:rect.height,left:rect.left-box.left,right:rect.right-box.left,top:rect.top-box.top,bottom:rect.bottom-box.top},seen=r.width>0&&r.height>0&&r.bottom>0&&r.top<H&&r.right>0&&r.left<W;
      if(seen)next.push({el,x:r.left,y:r.top,w:r.width,h:r.height,hit:true,round:parseFloat(getComputedStyle(el).borderTopLeftRadius)||0});
      pane(el,r,seen,wet);
    }
    for(const [el,q] of panes)if(!panels.has(el)||!el.isConnected)drop(el,q);
    if(next.length!==solid.length||next.some((r,i)=>r.x!==solid[i].x||r.y!==solid[i].y||r.w!==solid[i].w||r.h!==solid[i].h||r.el!==solid[i].el||r.round!==solid[i].round)){traces=[];solid=next;}
    if(wet)dryBy=0;else if(panes.size&&!dryBy)dryBy=performance.now()+44000;
  }

  function reset(){
    const count=Math.min(BUDGET.maxParticles,Math.ceil(p.particles.countPerMP*W*H/1e6));
    drops=Array.from({length:count},(_,i)=>({x:rand()*W,y:rand()*H,z:.48+rand()*.83,i}));
    // Lightning also depends on the wall bounds, even when no panel moved.
    cut=framed=null;
    traces=[];strike=rumble=null;nextStrike=time+1.8;
  }
  function hit(r,x,kind){
    if(kind==='snow'){
      traces.push({x,y:r.y,kind,t:0,life:4+rand()*6,size:.7+rand()*(p.snowCapPx||1)});
    }else if(kind==='ice'){
      traces.push({x,y:r.y,kind,t:0,life:.28,size:1.9});
    }else if(rand()<(p.splashChance||.06)){
      for(const v of [-1,1])traces.push({x,y:r.y,kind:'splash',t:0,v,life:.14+rand()*.1,size:.5+rand()*.6});
      if(rand()<.22&&traces.filter(s=>s.kind==='slide').length<(p.glassDropsMax||3))
        traces.push({x:rand()<.5?r.x+8:r.x+r.w-8,y:r.y+13,kind:'slide',t:0,life:2.8,size:1.2});
    }
  }
  function dot(x,y,r,a,b=r){
    cx.globalAlpha=a;cx.beginPath();cx.ellipse(x,y,r,b,0,0,7);cx.fill();
  }
  function line(x,y,dx,dy,a,width){
    cx.lineWidth=width;cx.globalAlpha=a;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+dx,y+dy);cx.stroke();
  }
  function landed(x,from,to){
    for(const r of solid)if(r.hit&&from<r.y&&to>=r.y&&x>r.x+18&&x<r.x+r.w-18)return r;
  }
  // Thunder, timing: a bolt about every 7.8 s with a glow inside the cloud halfway between.
  // The bolt reaches the ground in .1 s, the whole sky jumps, holds for .15 s and falls back evenly; all over after .9 s.
  const soft=document.createElement('canvas'),sg=soft.getContext('2d'),SOFT=2;
  let strike=null,rumble=null,nextStrike=1.5,cut=null;
  const ramp=(x,a,b)=>clamp((x-a)/(b-a));
  function crooked(x,y,dx,dy,rough,n){
    let pts=[[x,y],[x+dx,y+dy]];
    for(let r=rough;pts.length<n;r*=.7)pts=pts.flatMap((q,i)=>{
      if(!i)return [q];
      const a=pts[i-1],u=.4+rand()*.2,l=Math.hypot(q[0]-a[0],q[1]-a[1]),k=(rand()-.5)*2*r*l;
      return [[blend(a[0],q[0],u)+k*(q[1]-a[1])/l,blend(a[1],q[1],u)-k*(q[0]-a[0])/l],q];
    });
    return pts;
  }
  function newStrike(){
    const x=W*(W>1000?.24+rand()*.62:.14+rand()*.72),lean=(rand()-.5)*Math.min(W*.3,H*.5),main=crooked(x,-12,lean,H+40,.17,120),arms=[{pts:main,w:1,from:0,to:.1,fade:.9}];
    const grow=(from,i,side,len,w,start)=>{
      const [bx,by]=from[i],slope=.55+rand()*.6,pts=crooked(bx,by,side*len*slope*.75,len,.16,24);
      arms.push({pts,w,from:start,to:start+.07,fade:.46+rand()*.26});return pts;
    };
    let side=rand()<.5?-1:1;
    const count=2+(rand()<.5);
    for(let j=0;j<count;j++){
      const i=Math.floor(main.length*(.12+.2*j+rand()*.14)),arm=grow(main,i,side,H*(.5-.1*j+rand()*.2),.44-.07*j,.02+.1*i/main.length);
      if(rand()<.7)grow(arm,Math.floor(arm.length*(.3+rand()*.3)),rand()<.7?side:-side,H*(.12+rand()*.14),.24,.08);
      side=-side;
    }
    // One in four stays a bare bolt, without lighting the whole sky.
    return {at:time,arms,sky:rand()<.75?1:.12};
  }
  const inCloud=()=>{
    if(strike){const t=time-strike.at;return [.9*ramp(t,0,.1)*(1-ramp(t,.3,.9)),strike.arms[0].pts[0][0]/W];}
    if(rumble){const t=time-rumble.at;return [rumble.power*ramp(t,0,.13)*(1-ramp(t,.2,.95)),rumble.x];}
    return [0,.5];
  };
  // A tapering ribbon along the points, cut where the bolt has got to. Directions are worked out once per bolt.
  function ribbon(g,arm,reach,width){
    const {pts}=arm,last=pts.length-1,n=Math.max(1,Math.ceil(last*reach));
    arm.side??=pts.map((q,i)=>{
      const a=pts[Math.max(0,i-1)],b=pts[Math.min(last,i+1)],l=(Math.hypot(b[0]-a[0],b[1]-a[1])||1)/(1-.6*i/last)*2;
      return [(a[1]-b[1])/l,(b[0]-a[0])/l];
    });
    g.beginPath();
    for(let i=0;i<=n;i++)g.lineTo(pts[i][0]+arm.side[i][0]*width,pts[i][1]+arm.side[i][1]*width);
    for(let i=n;i>=0;i--)g.lineTo(pts[i][0]-arm.side[i][0]*width,pts[i][1]-arm.side[i][1]*width);
    g.closePath();g.fill();
  }
  // The HDR layer: raised when a storm starts and taken down with it. Until it is ready, or without WebGPU, the bolt is 2D.
  let hot=null,hotLayer=null,lit=false,framed=null,refused=!navigator.gpu;
  function raise(){
    const c=hotLayer=layer();c.className='wp-bolt';fc.after(c);
    const fail=()=>{if(hotLayer===c){refused=true;lower();}};
    makeBolt(c,fail).then(made=>{
      if(hotLayer!==c)return made?.stop();
      if(!made)return fail();
      hot=made;framed=null;
    },error=>{console.warn('HDR lightning fallback',error);fail();});
  }
  function lower(){hot?.stop();hotLayer?.remove();hot=hotLayer=framed=null;lit=false;}
  function drawBolt(...args){
    try{hot.draw(...args);}catch{refused=true;lower();}
  }
  const glowSegments=[],coreSegments=[];
  function blaze(t,thick,glass){
    // Numbers are sRGB-encoded with 1 as paper white; 3.4 is past any headroom, so the channel shows at the display's peak.
    const power=t<.1?.55:(1-ramp(t,.27,.9))**1.4,soft=glowSegments,sharp=coreSegments;soft.length=sharp.length=0;
    for(const arm of strike.arms){
      const reach=ramp(t,arm.from,arm.to),left=1-ramp(t,arm.fade*.6,arm.fade);if(!reach||!left)continue;
      const {pts,w}=arm,last=pts.length-1,n=Math.max(1,Math.ceil(last*reach)),on=power*(w<1?left:Math.min(1,left*2));
      const half=i=>Math.max(.55,2.9*w*(.35+.65*thick))*(1-.5*i/last),add=(list,i,j,open,behind,spread,far)=>list.push(...pts[i],...pts[j],half(i),half(j),open,behind,spread,far);
      for(let i=0;i<n;i++){add(sharp,i,i+1,3.4*on,0,1,half(i)+2);add(soft,i,i+1,.85*on*w**.5,1.75*on*w**.5,1.5+1.7*w,20+56*w);}
      for(let i=0;i<n;i+=8)add(soft,i,Math.min(n,i+8),.3*on*w,.3*on*w,26*w+6,60+260*w);
    }
    drawBolt(W,H,dpr,tap?glass.map(r=>({...r,el:null})):glass,soft,sharp);lit=true;
  }
  function thunder(){
    if(!hotLayer&&!refused&&live())raise();
    if(strike&&time-strike.at>.9)strike=null;
    if(rumble&&time-rumble.at>.95)rumble=null;
    if(live()&&time>=nextStrike){
      const [a,b]=p.flashIntervalS,wait=blend(a,b,rand());
      strike=newStrike();rumble={at:time+wait*.6,power:.55+rand()*.45,x:.15+rand()*.7};nextStrike=time+wait;
    }
    if(!strike){
      // Panel windows are put up ahead of the bolt, and wiped after it.
      if(hot&&(lit||framed!==solid)){lit=false;framed=solid;drawBolt(W,H,dpr,tap?[]:solid);}
      return;
    }
    const t=time-strike.at,flash=t<.1?.09*t/.1:1-ramp(t,.27,.9),thick=t<.1?.42:blend(.3,1,(1-ramp(t,.2,.9))**1.2),glass=solid.filter(r=>r.round!=null);
    cx.globalAlpha=.36*flash*strike.sky;cx.fillStyle='#f4f6fa';cx.fillRect(0,0,W,H);
    if(hot)blaze(t,thick,glass);
    // A refractive panel refracts the bolt from the 2D layer, so it is painted there as well.
    if(hot&&!tap)return;
    const draw=(g,widths)=>{
      for(const [extra,alpha,color] of widths){
        g.fillStyle=color;
        for(const arm of strike.arms){
          const reach=ramp(t,arm.from,arm.to),left=1-ramp(t,arm.fade*.6,arm.fade);if(!reach||!left)continue;
          g.globalAlpha=alpha*(arm.w<1?left:Math.min(1,left*2));
          ribbon(g,arm,reach,Math.max(1.4,7*arm.w*thick)+extra*(.4+.6*arm.w)*(.4+.6*thick));
        }
      }
    };
    // Sharp in the gaps, blurred behind every panel as light through thick glass.
    // measure() replaces solid whenever a panel moves, so its identity says whether the outlines still hold.
    if(cut?.of!==solid){
      const panels=new Path2D();for(const r of glass)panels.roundRect(r.x,r.y,r.w,r.h,r.round);
      const gaps=new Path2D(panels);gaps.rect(0,0,W,H);cut={of:solid,panels,gaps};
    }
    const {panels,gaps}=cut;
    cx.save();cx.clip(gaps,'evenodd');
    draw(cx,[[54,.035,'#ffeec4'],[26,.07,'#fff0cc'],[10,.16,'#fff4d8'],[0,1,'#fffdf6']]);cx.restore();
    if(!glass.length)return;
    const w=Math.ceil(W/SOFT),h=Math.ceil(H/SOFT);if(soft.width!==w||soft.height!==h){soft.width=w;soft.height=h;}
    sg.setTransform(1,0,0,1,0,0);sg.clearRect(0,0,w,h);sg.setTransform(1/SOFT,0,0,1/SOFT,0,0);
    draw(sg,[[120,.07,'#fff0cc'],[72,.1,'#fff0cc'],[40,.16,'#fff4dc'],[22,.34,'#fff8ea'],[11,.6,'#fffdf6'],[4,.8,'#fff']]);
    cx.save();cx.clip(panels);cx.globalAlpha=1;cx.imageSmoothingQuality='high';cx.drawImage(soft,0,0,w*SOFT,h*SOFT);cx.restore();
  }
  function fx(dt){
    cx.setTransform(scale,0,0,scale,0,0);cx.clearRect(0,0,W,H);
    cx.fillStyle=cx.strokeStyle='#eef6ff';
    for(let i=0;i<p.stars*1.5&&i<stars.length;i++){
      const [x,y,z]=stars[i];
      dot(x*W,y*H,z,.40+.18*Math.sin(time*.8+i)+.15*z);
    }
    const phase=time%49-21;
    if(meteor())line(W*.6-phase*112,H*.15+phase*54,46,-22,.28*Math.sin(phase*Math.PI),.95);
    const a=p.particles,tilt=Math.tan(a.tiltDeg*Math.PI/180);
    for(const d of drops){
      const kind=a.type==='mix'?(d.i%2?'rain':'snow'):a.type;
      const snow=kind==='snow',z=d.z,vy=a.speedPxS*z*(a.type==='mix'&&snow?.36:1);
      const vx=-vy*tilt+(snow?Math.sin(d.i+time*1.9)*24:0);
      const last=d.y;d.y+=vy*dt;d.x+=vx*dt;
      if(d.x<0)d.x+=W;if(d.x>W)d.x-=W;
      const r=kind!=='grit'&&landed(d.x,last,d.y);
      if(r)hit(r,d.x,kind);
      if(r||d.y>H+38){
        // Re-seed throughout the viewport so lower gutters still receive precipitation.
        d.y=r?rand()*H:-12;d.x=rand()*W;continue;
      }
      if(kind==='rain'){
        const len=a.sizePx*z;
        line(d.x,d.y,len*tilt,-len,.28*z,.38+.68*z);
      }else{
        const size=(a.type==='mix'?3:a.sizePx)*z*.5;
        if(snow&&z>1)dot(d.x,d.y,size*1.55,.12);
        dot(d.x,d.y,size,kind==='ice'?.85:.54*z);
      }
    }
    if(drops.length&&!tap)for(const r of solid)cx.clearRect(r.x,r.y,r.w,r.h);
    if(p.flashIntervalS)thunder();
    if(traces.length)marks(dt);
    tap?.('fx',fc);
  }
  function marks(dt){
    traces=traces.filter(s=>(s.t+=dt)<s.life);
    for(const s of traces){
      const f=s.t/s.life,bell=4*f*(1-f);
      if(s.kind==='slide'){
        const y=s.y+44*f*f;
        line(s.x,y,0,-6,.24*bell,1);dot(s.x,y,1.2,.68*bell,1.8);
      }else if(s.kind==='snow'){
        const size=s.size*(.35+.65*Math.min(1,f*2))*Math.min(1,(1-f)*4);
        dot(s.x,s.y-size*.34,size*1.58,.78,size*.64);
      }else dot(s.x+(s.v||-1)*f*6,s.y-bell*(s.kind==='ice'?11:4),s.size,.82*(1-f*.7));
    }
  }

  // Water on the glass: one small canvas per panel, painted above its fill and below its text.
  const wetOf=()=>p.particles.type==='rain'?Math.min(1,p.particles.countPerMP/240):p.particles.type==='mix'?.3:0;
  const bead=(()=>{
    const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=64;
    const body=g.createLinearGradient(0,4,0,60);body.addColorStop(0,'rgba(8,14,26,.42)');body.addColorStop(.45,'rgba(120,145,175,.12)');body.addColorStop(1,'rgba(240,248,255,.62)');
    g.beginPath();g.arc(32,32,28,0,7);g.fillStyle=body;g.fill();
    g.lineWidth=2.4;g.strokeStyle='rgba(6,10,20,.28)';g.beginPath();g.arc(32,32,27,3.5,5.9);g.stroke();
    g.strokeStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(32,32,26.5,.5,2.6);g.stroke();
    g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(23,18,5.4,3.4,-.6,0,7);g.fill();
    return c;
  })();
  const panes=new Map();
  let dryBy=0;
  const drop=(el,q)=>{q.c.remove();panes.delete(el);};
  const newDrop=q=>({x:rand()*q.w,y:rand()*q.h,r:1.5+rand()**2.4*4.4,s:.86+rand()*.3,v:0,a:0});
  function pane(el,r,seen,wet){
    let q=panes.get(el);
    if(!q){
      if(!wet||!seen||!live())return;
      const c=layer();c.className='wp-wet';el.append(c);
      q={c,g:c.getContext('2d'),drops:[],w:0,h:0,k:0,wait:rand()*4,dirty:true};panes.set(el,q);
    }
    q.on=seen;
    // Off-screen panels keep their beads but give the pixels back.
    if(!seen){if(q.k)q.c.width=q.c.height=q.k=0;return;}
    const w=Math.round(r.width),h=Math.round(r.height),k=Math.min(2,devicePixelRatio,Math.sqrt(BUDGET.paneMaxPixels/(w*h)));
    if(w!==q.w||h!==q.h||k!==q.k){
      q.k=k;q.c.width=w*k;q.c.height=h*k;
      q.drops=q.drops.filter(d=>d.x<w&&d.y<h);q.w=w;q.h=h;q.dirty=true;
    }
    q.want=Math.round(Math.min(54,w*h/1e5*15)*wet*(p.gust?1.5:1));
    if(wet&&!q.drops.length)for(let i=0;i<q.want*.6;i++)q.drops.push(newDrop(q));
  }
  // Driven by a hurricane, beads race along the wind like water on the window of a fast train: they stick, let go,
  // stretch, and leave a thin streak behind. Each keeps its own heading, a few degrees off the rain outside.
  const launch=d=>{d.v=40+rand()*80;d.top=170+rand()*330;d.turn=(rand()-.5)*.2;d.path=[];d.born=rand()*9;};
  const heading=d=>{const a=Math.atan(p.gust)+d.turn+.07*Math.sin(time*1.7+d.born);return [-Math.sin(a),Math.cos(a)];};
  const stretch=d=>1+Math.min(1.5,d.v/190);
  function race(q,d,dt){
    // Surface tension holds it back in short fits.
    const grip=.5+.5*Math.sin(time*(2.2+d.s*2)+d.born*7),goal=d.top*(.22+.78*grip)*(.55+d.r/8);
    d.v+=(goal-d.v)*Math.min(1,dt*4.5);
    const [ux,uy]=heading(d),step=d.v*dt;d.ux=ux;d.uy=uy;
    d.x+=ux*step;d.y+=uy*step;
    d.path.push([d.x,d.y,time]);while(d.path.length>2&&(d.path.length>160||time-d.path[0][2]>.55))d.path.shift();
    if((d.gap=(d.gap||0)+step)>34+d.s*34){
      d.gap=0;d.r-=.035;
      const tail={x:d.x-ux*d.r*3+(rand()-.5)*2,y:d.y-uy*d.r*3,r:.6+rand()*.8,s:1,v:0,a:1,dry:.5+rand()*1.6};q.drops.push(tail);mark(tail);
    }
    for(const o of q.drops)if(o!==d&&!o.v&&o.r&&o.dry==null&&Math.hypot(o.x-d.x,o.y-d.y)<d.r+o.r){mark(o);d.r=Math.min(6,Math.cbrt(d.r**3+o.r**3));o.r=0;}
    if(d.r<1.3){d.v=0;d.path=null;}
  }
  const tall=d=>d.v?1.18+Math.min(.5,d.v/240):1/d.s;
  let x0,y0,x1,y1;
  function mark(d){
    const long=p.gust?d.r*stretch(d)*1.3:0,rx=Math.max(d.r*d.s,long)+1,ry=Math.max(d.r*tall(d),long)+1;
    if(d.path?.length){const [x,y]=d.path[0];x0=Math.min(x0,x-3);x1=Math.max(x1,x+3);y0=Math.min(y0,y-3);y1=Math.max(y1,y+3);}
    x0=Math.min(x0,d.x-rx);x1=Math.max(x1,d.x+rx);y0=Math.min(y0,d.y-ry);y1=Math.max(y1,d.y+ry);
  }
  function run(q,d,dt){
    // The random part grows with the square root of time, so a bead wanders equally at 60 and 120 Hz.
    d.v=Math.max(9,Math.min(150,d.v+36.4*dt+(rand()-.5)*260*Math.sqrt(dt/60)));d.y+=d.v*dt;d.x+=Math.sin(d.y*.11+d.s*40)*d.v*.07*dt;
    if((d.gap=(d.gap||0)+d.v*dt)>13+d.s*13){
      d.gap=0;d.r-=.07;
      const tail={x:d.x+(rand()-.5)*1.4,y:d.y-d.r*2.2,r:.9+rand()*1.1,s:1,v:0,a:1,dry:2+rand()*5};
      q.drops.push(tail);mark(tail);
    }
    for(const o of q.drops)if(o!==d&&!o.v&&o.r&&o.y>d.y-d.r&&Math.hypot(o.x-d.x,o.y-d.y)<d.r+o.r){mark(o);d.r=Math.min(7,Math.cbrt(d.r**3+o.r**3));o.r=0;}
  }
  function wetGlass(dt){
    const wet=wetOf(),late=dryBy&&performance.now()>dryBy;
    for(const [el,q] of panes){
      if(late){drop(el,q);continue;}
      if(!q.on&&wet)continue;
      if(wet&&q.drops.length<q.want&&rand()<dt*q.want*.25)q.drops.push(newDrop(q));
      q.wait-=dt;
      if(wet&&p.gust&&q.wait<0&&q.drops.length){
        // Several at once on a large panel. Most come from what is already there, the rest are blown in over the windward edges.
        q.wait=(.05+rand()*.2)*Math.max(.5,18e4/(q.w*q.h));
        let d=q.drops[Math.floor(rand()*q.drops.length)];
        if(d.v||d.dry!=null||rand()<.35){const side=rand()*(q.w+q.h*p.gust)<q.w;d=newDrop(q);d.a=1;if(side)d.y=-4;else d.x=q.w+4;q.drops.push(d);}
        mark(d);d.r=Math.max(d.r,2.3+rand()**2*2.6);launch(d);
      }else if(wet&&q.wait<0&&q.drops.length){
        // Now and then one bead grows heavy enough to run.
        q.wait=(3+rand()*7)/(.35+wet);
        const d=q.drops[Math.floor(rand()*q.drops.length)];if(d.y<q.h*.7&&!d.v){mark(d);d.r=Math.max(d.r,4.6+rand()*1.6);d.v=14;}
      }
      x0=y0=Infinity;x1=y1=-Infinity;
      for(const d of q.drops){
        const drying=d.dry!=null&&(d.dry-=dt)<0;
        if(!dt||(wet&&!d.v&&!drying&&d.a===1))continue;
        mark(d);
        d.a=Math.min(1,d.a+dt*2.5);
        if(!wet)d.r-=dt*.16;
        if(drying)d.r-=dt*.5;
        if(d.path&&p.gust)race(q,d,dt);else if(d.v){d.path=null;run(q,d,dt);}
        mark(d);
      }
      if(x1>x0)q.drops=q.drops.filter(d=>d.r>.35&&d.y<q.h+(d.path?90:6)&&d.x>(d.path?-90:-9));
      if(!wet&&!q.drops.length){drop(el,q);continue;}
      if(q.on&&(q.dirty||x1>x0))paint(q);
    }
  }
  // Repaints only the box around beads that changed, snapped to whole pixels so the rest stays identical.
  function paint(q){
    const {g,k,c}=q,full=q.dirty;q.dirty=false;
    const l=full?0:Math.max(0,Math.floor(x0*k)),t=full?0:Math.max(0,Math.floor(y0*k));
    const w=(full?c.width:Math.min(c.width,Math.ceil(x1*k)))-l,h=(full?c.height:Math.min(c.height,Math.ceil(y1*k)))-t;
    if(w<=0||h<=0)return;
    g.save();g.beginPath();g.rect(l,t,w,h);g.clip();g.clearRect(l,t,w,h);g.scale(k,k);
    for(const d of q.drops){
      if(p.gust&&!d.path&&d.r>1.2&&d.ux==null){const a=Math.atan(p.gust)+(d.s-1)*.8;d.ux=-Math.sin(a);d.uy=Math.cos(a);}
      if(d.ux!=null&&p.gust){
        // The streak is one tapering shape with one fade, so it has no joints.
        const n=(d.path?.length||0)-1;
        if(n>1){
          const [tx,ty]=d.path[0],wash=g.createLinearGradient(tx,ty,d.x,d.y),half=d.r*.52,nx=-d.uy,ny=d.ux;
          wash.addColorStop(0,'rgba(214,230,250,0)');wash.addColorStop(.6,'rgba(214,230,250,.09)');wash.addColorStop(1,'rgba(226,238,255,.34)');
          g.globalAlpha=d.a;g.fillStyle=wash;g.beginPath();g.moveTo(tx,ty);
          for(let i=1;i<=n;i++){const [x,y]=d.path[i],e=half*Math.sqrt(i/n);g.lineTo(x+nx*e,y+ny*e);}
          for(let i=n;i>0;i--){const [x,y]=d.path[i],e=half*Math.sqrt(i/n);g.lineTo(x-nx*e,y-ny*e);}
          g.closePath();g.fill();
        }
        // Stretched along its path while its light still comes from above.
        const m=d.path?stretch(d):1.3,c=d.ux,e=d.uy,u=1/Math.sqrt(m);
        g.save();g.translate(d.x,d.y);g.transform(u+(m-u)*c*c,(m-u)*c*e,(m-u)*c*e,u+(m-u)*e*e,0,0);
        g.globalAlpha=d.a*.88;g.drawImage(bead,-d.r,-d.r,d.r*2,d.r*2);g.restore();continue;
      }
      const rx=d.r*d.s,ry=d.r*tall(d);
      if((d.x+rx)*k<l||(d.x-rx)*k>l+w||(d.y+ry)*k<t||(d.y-ry)*k>t+h)continue;
      g.globalAlpha=d.a*.82;g.drawImage(bead,d.x-rx,d.y-ry,rx*2,ry*2);
    }
    g.restore();
  }

  // A shooting star crosses in one second, so it gets every frame.
  const meteor=()=>p.stars>65&&time%49>21&&time%49<22;
  let frameId=0,timer=0,last=0,litAt=0,nextSky=0,nextFx=0,prevFx=0,target=0;
  const live=()=>!stopped&&scene.anim&&!calm.matches&&!!render,busy=()=>drops.length>0||panes.size>0;

  // Quality. beat is the display's own interval, measured with nothing being drawn, so a 60 Hz screen is never mistaken
  // for a slow 120 Hz one. Two bad windows in a row trigger a fresh measurement before anything is lowered.
  // brisk is the first thing to go: clouds, flashes and the glass fall back to their saving rates before any pixels are lost.
  let brisk=true,beat=0,probe=[],probedAt=0,gaps=[],bad=0,streak=0,fineSince=0,raisedAt=-1e9,hold=10000;
  function judge(t){
    const idle=probe.sort((a,b)=>a-b)[3],known=beat;probe=null;gaps=[];bad=streak=0;fineSince=probedAt=t;beat=Math.min(42,idle);
    if(!known||idle>known*1.4||quality<.4)return;
    hold=t-raisedAt<hold?Math.min(hold*2,160000):10000;
    if(brisk)brisk=false;else{quality*=.6;regrade();}
  }
  function note(t,gap,cost){
    if(!gap)return;
    const wide=busy()?gap>beat*1.5:t-target>beat*2+4;
    gaps.push(gap);if(wide||cost>beat*.7)bad++;
    if(gaps.length<20)return;
    const slow=bad>7,mid=gaps.sort((a,b)=>a-b)[10];gaps=[];bad=0;
    if(mid<beat*.8)beat=mid;
    streak=slow?streak+1:0;
    if(slow)fineSince=t;
    if(streak>1&&(quality>.4||t-probedAt>60000))probe=[];
    else if(!brisk&&t-fineSince>hold){raisedAt=fineSince=t;if(quality<1){quality=quality>.5?1:.6;regrade();}else brisk=true;}
  }

  function fit(){
    const s=Math.min(1,Math.sqrt(BUDGET.skyMaxPixels*quality/(W*H)));
    gc.width=Math.ceil(W*s);gc.height=Math.ceil(H*s);
    scale=Math.min(dpr,Math.sqrt(BUDGET.fxMaxPixels*quality/(W*H)));
    fc.width=Math.ceil(W*scale);fc.height=Math.ceil(H*scale);
  }
  const regrade=()=>{fit();sky();fx(0);};
  // Phone toolbars come and go while scrolling. The wall keeps its full height there, so the sky is not rebuilt each time.
  const height=()=>Math.max(1,wall.clientHeight);
  function size(){
    W=Math.max(1,wall.clientWidth);H=Math.max(1,height());dpr=devicePixelRatio;
    p=sample(scene.wx,scene.solar());reset();fit();stale=true;refresh();
  }
  // Behind a refractive panel the quiet layers move at half the rate.
  const pace=()=>tap?2:1;
  function frame(t){
    const begin=performance.now(),gap=last?t-last:0;frameId=0;last=t;
    if(stopped||document.hidden)return;
    if(dpr!==devicePixelRatio){size();return;}
    if(stale||(watched.length&&t-measured>=100)){measure();if(!live()){fx(0);wetGlass(0);}}
    if(!live())return;
    if(probe){
      if(gap)probe.push(gap);
      if(probe.length<12){frameId=requestAnimationFrame(frame);return;}
      judge(t);prevFx=t;
    }
    time+=Math.min(100,gap)/1000;
    if(t>=nextSky-beat/2||((strike||rumble&&time>=rumble.at)&&(brisk||t>=litAt+30))){
      const fps=brisk?Math.max(BUDGET.skyFps,Math.max(...p.speeds)/BUDGET.cloudStep):BUDGET.skyFps*quality;
      litAt=t;sky();nextSky=Math.max(t-beat,nextSky)+pace()*1000/fps;
    }
    // Busy skies run at whatever rate the display gives us; quiet ones stay at the saving rate.
    if(busy()||(p.stars&&(t>=nextFx-beat/2||meteor()))){
      const dt=Math.min(.12,(t-prevFx)/1000);fx(dt);if(panes.size)wetGlass(dt);
      prevFx=t;nextFx=Math.max(t-beat,nextFx)+pace()*1000/BUDGET.starFps/Math.sqrt(quality);
    }
    note(t,gap,performance.now()-begin);
    next();
  }
  function next(){
    target=Math.min(nextSky,p.stars?nextFx:Infinity);
    const wait=target-performance.now()-beat/2;
    // A quiet sky sleeps between its few frames instead of waking for every refresh.
    if(busy()||probe||wait<4||meteor())frameId=requestAnimationFrame(frame);
    else timer=setTimeout(()=>{timer=0;frameId=requestAnimationFrame(frame);},wait);
  }
  function halt(){cancelAnimationFrame(frameId);clearTimeout(timer);frameId=timer=last=0;}
  function queue(){
    stale=true;
    if(!live()&&!stopped&&!document.hidden){
      const before=solid;measure();
      // With reduced motion no animation frame will pick up a changed mask.
      if(render&&solid!==before)fx(0);
      return;
    }
    if(live()&&!frameId&&!document.hidden&&busy()){clearTimeout(timer);timer=0;frameId=requestAnimationFrame(frame);}
  }
  function refresh(notify=true){
    // Notify last so a nested update cancels the already scheduled frame.
    halt();if(stopped)return;
    if(!live()){strike=rumble=null;lower();for(const [el,q] of panes)drop(el,q);}
    else if(hotLayer&&!p.flashIntervalS)lower();
    if(document.hidden)return;
    // A static sky has no animation frame to catch a delayed density change.
    if(dpr!==devicePixelRatio){dpr=devicePixelRatio;fit();framed=null;}
    due=notify;p=sample(scene.wx,scene.solar());
    measure();
    sky();
    if(render){fx(0);wetGlass(0);}else cx.clearRect(0,0,fc.width,fc.height);
    if(live()){prevFx=nextFx=nextSky=performance.now();next();}
    if(notify)onTone(tonePixels);
  }
  function update(changes){
    Object.assign(scene,changes);
    const change=p.particles.type!==WX[scene.wx].day.particles.type||family!==scene.wx;
    family=scene.wx;p=sample(scene.wx,scene.solar());if(change)reset();
    stale=true;refresh();
  }
  function resized(){
    if(W!==Math.max(1,wall.clientWidth)||H!==height()||dpr!==devicePixelRatio)size();else queue();
  }

  let bounds;
  function stop(){
      stopped=true;halt();lower();off.abort();sizes.disconnect();bounds?.disconnect();watched=[];solid=[];tap=null;
      for(const [el,q] of panes)drop(el,q);
      releaseWebGL(gl);
      gc.width=gc.height=1;gc.remove();fc.remove();wall.style.background='';
  }
  try{
    scene={...scene};sync();size();
    bounds=new ResizeObserver(resized);
    try{bounds.observe(wall,{box:'device-pixel-content-box'});}catch{bounds.observe(wall);}
    const on=(to,type,run,options)=>to.addEventListener(type,run,{signal:off.signal,...options});
    function watchDensity(){
      const media=matchMedia('(resolution: '+devicePixelRatio+'dppx)');
      on(media,'change',()=>{watchDensity();resized();},{once:true});
    }
    watchDensity();
    on(window,'resize',resized);on(window,'scroll',queue,{passive:true,capture:true});
    on(document,'visibilitychange',refresh);on(calm,'change',refresh);
    on(gc,'webglcontextlost',e=>{e.preventDefault();render=null;gc.hidden=true;reconcile();refresh();});
    on(gc,'webglcontextrestored',()=>{render=init();gc.hidden=!render;reconcile();refresh();});
  }catch(error){stop();throw error;}
  return {
    update, sync(){sync();refresh(false);},get boxes(){return solid;},
    // Pass null to stop.
    tap(fn){tap=fn;framed=null;},
    stop,
    get ok(){return !!render;},get quality(){return quality;},get brisk(){return brisk;},get beat(){return beat;},get busy(){return busy();},get hdr(){return !!hot;}
  };
}
